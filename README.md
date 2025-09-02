# Google Apps Script Deployment Guide

## First-Time Deployment

### Step 1: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Name it something like "Form Submissions"

### Step 2: Open Apps Script Editor

1. In your Google Sheet, go to **Extensions → Apps Script**
2. Delete any default code in the editor
3. Copy all code from `Code.gs` in this folder
4. Paste it into the Apps Script editor
5. Name the project (e.g., "Form Handler")
6. Click the save icon (Ctrl/Cmd + S)

### Step 3: Deploy as Web App

1. Click **Deploy** button (top right) → **New Deployment**
2. Click the gear icon → Select **"Web app"**
3. Configure settings:
   - **Description:** "Form Handler v1" (or any description)
   - **Execute as:** "Me (<your@email.com>)"
   - **Who has access:** "Anyone" Important!
4. Click **Deploy**
5. **Copy the Web App URL** (looks like: `https://script.google.com/macros/s/AKfycbw.../exec`)
   - Save this URL - you'll need it for the HTML form!
6. Click **Done**

### Step 4: Test the Deployment

1. Paste the Web App URL in a browser
2. You should see: `{"status":"active","message":"Form handler is running","version":"1.0.0"}`
3. Your backend is ready!

---

## Updating the Apps Script

When you make changes to `Code.gs`:

### Step 1: Copy Updated Code

1. Copy the updated code from `Code.gs`

### Step 2: Update in Apps Script Editor

1. Go back to your Google Sheet
2. Open **Extensions → Apps Script**
3. Select all existing code and delete it
4. Paste the new code
5. Save (Ctrl/Cmd + S)

### Step 3: Deploy New Version

1. Click **Deploy** → **Manage Deployments**
2. Click the **pencil icon** to edit
3. Under "Version", select **"New version"**
4. Add a description (e.g., "Added validation")
5. Click **Deploy**
6. The Web App URL stays the same!

---

## Quick Reference

### Web App URL Location

After deployment, find your URL:

- **Deploy** → **Manage Deployments** → Look under "Web app" → URL

### Viewing Logs

Debug issues by checking logs:

- In Apps Script editor: **Execution** tab (left sidebar)
- Shows all function calls and console.log outputs
