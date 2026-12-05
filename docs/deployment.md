# Deployment Guide

This guide deploys the `release` branch of Campus Study Group Finder to one small AWS EC2 server. The server downloads the code from GitHub, installs the packages and keeps the app running on port 80.

## What you need

- An AWS account and the AWS CLI signed in (`aws sts get-caller-identity` should print your user).
- The public GitHub repository: `https://github.com/footyslegs/campus-study-group-finder-web`
- The `release` branch must hold the version you want to deploy. Code reaches `release` only through a pull request from `dev` that passed CI.

All commands below use the `us-east-1` region:

```
export AWS_DEFAULT_REGION=us-east-1
```

## 1. Write the start up script

Save this as `userdata.sh`. AWS runs it once when the server first starts.

```
#!/bin/bash
dnf install -y nodejs git
git clone -b release https://github.com/footyslegs/campus-study-group-finder-web /opt/csgf-web
cd /opt/csgf-web && npm ci --omit=dev
chown -R ec2-user:ec2-user /opt/csgf-web
cat > /etc/systemd/system/csgf-web.service <<UNIT
[Unit]
Description=Campus Study Group Finder web app
After=network.target

[Service]
User=ec2-user
WorkingDirectory=/opt/csgf-web
Environment=PORT=80
Environment=SESSION_SECRET=$(openssl rand -hex 24)
ExecStart=$(command -v node) src/server.js
AmbientCapabilities=CAP_NET_BIND_SERVICE
Restart=always

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable --now csgf-web
```

What it does:

- Installs Node.js and Git.
- Clones the `release` branch and installs only the packages the app needs to run.
- Creates a service that starts the app on port 80, gives it a random `SESSION_SECRET` for the sign in cookie, and restarts it if it stops.

## 2. Open port 80

Create a security group that lets web traffic in:

```
VPC=$(aws ec2 describe-vpcs --filters Name=isDefault,Values=true --query 'Vpcs[0].VpcId' --output text)
SG=$(aws ec2 create-security-group --group-name csgf-web-sg --description "Campus Study Group Finder web, HTTP only" --vpc-id $VPC --query GroupId --output text)
aws ec2 authorize-security-group-ingress --group-id $SG --protocol tcp --port 80 --cidr 0.0.0.0/0
```

Only port 80 is open. There is no SSH access to the server.

## 3. Start the server

```
AMI=$(aws ssm get-parameter --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 --query Parameter.Value --output text)
IID=$(aws ec2 run-instances --image-id $AMI --instance-type t3.micro --security-group-ids $SG --user-data file://userdata.sh --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=csgf-web}]' --query 'Instances[0].InstanceId' --output text)
aws ec2 wait instance-running --instance-ids $IID
aws ec2 describe-instances --instance-ids $IID --query 'Reservations[0].Instances[0].PublicIpAddress' --output text
```

The last command prints the public address of the server. The same steps can be done in the AWS console under **EC2**, **Launch instance**, by pasting the script into **Advanced details**, **User data**.

## 4. Check the deployed app

1. Wait about one minute for the start up script to finish.
2. Open `http://<public address>/health`. It should answer with `{"status":"ok"}`.
3. Open `http://<public address>/`. The sign in page should load. Sign in with any name and a student ID, then check that you can see the group list, create a group, open it, join it and leave it.

## 5. Deploy a newer version

1. Merge the new work into `dev` through pull requests.
2. Open a pull request from `dev` into `release`, wait for CI, review it and merge it.
3. Terminate the old server (step 6) and repeat step 3. The new server pulls the newest `release`.

## 6. Remove the resources

When the app is no longer needed, delete everything so nothing keeps running:

```
aws ec2 terminate-instances --instance-ids $IID
aws ec2 wait instance-terminated --instance-ids $IID
aws ec2 delete-security-group --group-id $SG
```

## Run it locally or on VLab

```
git clone https://github.com/footyslegs/campus-study-group-finder-web
cd campus-study-group-finder-web
git checkout release
npm ci
npm start
```

Then open `http://localhost:3000`.
