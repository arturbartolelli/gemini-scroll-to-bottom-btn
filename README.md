# Gemini Scroll to Bottom Button

A simple browser extension that adds a "Scroll to Bottom" button to `gemini.google.com` conversations. This is particularly useful for navigating long chats quickly.

## Features

-   Adds a floating button to scroll smoothly to the end of the conversation.
-   The button automatically appears when you scroll up and hides when you are at the bottom of the page.

## Local Installation (for Testing & Development)

This extension is yet to be published on the official Firefox Add-on store. You can install it locally for testing purposes by following these steps.

1.  **Clone or Download the Repository**
    Download the files from this repository and save them into a dedicated folder on your computer (e.g., `gemini-scroll-extension`).

2.  **Open Your Browser's Debugging Tools**
    Open your Firefox-based browser (Firefox, Zen Browser, etc.). In the address bar, type `about:debugging` and press Enter.

3.  **Navigate to "This Firefox"**
    In the left-hand menu, click on the **This Firefox** option.

4.  **Load the Extension**
    Click the **Load Temporary Add-on...** button.

5.  **Select the Manifest File**
    Navigate to the folder where you saved the extension files and select the `manifest.json` file.

6.  **Done!**
    The extension is now installed temporarily and will remain active until you close the browser. Go to `gemini.google.com` to see the scroll button in action on any long conversation.

## For Developers: Making Changes

If you make any changes to the code (`.js` or `.css` files), you just need to go back to the `about:debugging` page and click the **Reload** button next to the extension's name. Then, refresh the Gemini tab to see your changes.

## File Structure

-   `manifest.json`: The core file that defines the extension's properties and permissions.
-   `gemini_scroll.js`: Contains all the JavaScript logic for creating the button, handling scroll events, and managing positioning.
-   `index.css`: Contains the CSS rules for styling the button and its behavior.
