# Deployment Guide

This guide deploys the `release` branch of Campus Study Group Finder to Azure App Service. It uses the Azure portal only, so nothing has to be installed on the computer.

## What you need

- An Azure account (the Azure for Students subscription works).
- The public GitHub repository: `https://github.com/footyslegs/campus-study-group-finder-web`
- The `release` branch must hold the version you want to deploy. Code reaches `release` only through a pull request from `dev` that passed CI.

## 1. Create the web app

1. Sign in at `https://portal.azure.com`.
2. Search for **App Services** and choose **Create**, then **Web App**.
3. On the **Basics** tab fill in:
   - **Resource group:** create a new one named `csgf-web-rg`.
   - **Name:** a unique name, for example `csgf-web-amoraki2`. This becomes part of the URL.
   - **Publish:** Code.
   - **Runtime stack:** Node 22 LTS.
   - **Operating system:** Linux.
   - **Region:** one close to you, for example East US.
   - **Pricing plan:** Free F1.
4. Choose **Review + create**, then **Create**. Wait for "Your deployment is complete" and choose **Go to resource**.

## 2. Set the application settings

1. In the web app menu open **Settings**, then **Environment variables**.
2. Add these app settings and choose **Apply**:

| Name | Value | Why |
|------|-------|-----|
| `SESSION_SECRET` | a long random text | Signs the sign in cookie. |
| `SCM_DO_BUILD_DURING_DEPLOYMENT` | `true` | Makes Azure run `npm install` when it deploys. |

Azure sets `PORT` by itself and the app reads it, so no port setting is needed.

## 3. Connect the release branch

1. In the web app menu open **Deployment**, then **Deployment Center**.
2. Set **Source** to **External Git**.
3. Fill in:
   - **Repository:** `https://github.com/footyslegs/campus-study-group-finder-web`
   - **Branch:** `release`
   - **Repository type:** Public
4. Choose **Save**. Azure pulls the branch, installs the packages and starts the app with `npm start`.
5. Open the **Logs** tab and wait until the newest entry shows **Success**.

## 4. Check the deployed app

1. Open **Overview** and choose the **Default domain** link.
2. The sign in page should load. Sign in with any name and a student ID, then check that you can see the group list, create a group, open it, join it and leave it.
3. `/health` on the same address should answer with `{"status":"ok"}`.

## 5. Deploy a newer version

1. Merge the new work into `dev` through pull requests.
2. Open a pull request from `dev` into `release`, wait for CI, review it and merge it.
3. In **Deployment Center** choose **Sync**. Azure pulls `release` again and restarts the app.

## 6. Remove the resources

When the app is no longer needed, delete everything so nothing keeps running:

1. Search for **Resource groups** and open `csgf-web-rg`.
2. Choose **Delete resource group**, type the name to confirm and choose **Delete**.

## Run it locally or on VLab

```
git clone https://github.com/footyslegs/campus-study-group-finder-web
cd campus-study-group-finder-web
git checkout release
npm ci
npm start
```

Then open `http://localhost:3000`.
