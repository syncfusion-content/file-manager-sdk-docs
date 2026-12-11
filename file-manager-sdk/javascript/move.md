---
layout: post
title: Move in JavaScript File Manager | Syncfusion
description: Learn how to move files and folders with the Move command in the JavaScript File Manager, and how to configure it and handle the beforeMove and move events.
control: File Manager
platform: file-manager-sdk
documentation: ug
domainurl: https://help.syncfusion.com/file-manager-sdk
appliesto: UI Component Suite, File Manager SDK
---

# Move in JavaScript File Manager

The **Move** command relocates the selected files and folders to a destination folder that you choose in a **Move** dialog. Unlike Cut and Paste, you do not have to navigate to the destination folder. Instead, you pick the destination folder in the dialog and confirm. Move works on files, folders, and multiple selected items, and is available from the toolbar and the context menu.

## How Move works

1. Select one or more files or folders.
2. Choose **Move** from the toolbar or from the context menu.
3. In the **Move** dialog, select the destination folder.
4. Click **Move**. The items appear in the destination folder.

The following behavior applies in the dialog:

* The **Move** button is unavailable when the selected destination is not valid: the item itself, one of its sub folders, or the folder that already contains it.
* If the destination already has an item with the same name, a duplicate-name prompt appears. Choose **Move and rename** to move the item with a new name, or skip it.
* If the dialog has no folders to show, it displays the message "No folders available".

> The file service provider must support the [`move`](./file-operations#move) file operation. See [File Operations](./file-operations) for the request and response details.

## Configuration

Move is included in the default toolbar items and in the default context menu for files and folders. To show or hide it, add or remove `Move` in the [`toolbarSettings.items`](https://ej2.syncfusion.com/javascript/documentation/api/file-manager#toolbarsettings), [`contextMenuSettings.file`](https://ej2.syncfusion.com/javascript/documentation/api/file-manager#contextmenusettings), and `contextMenuSettings.folder` properties.

## Events

* [`beforeMove`](https://ej2.syncfusion.com/javascript/documentation/api/file-manager#beforemove) - Triggered before the move operation starts. Inspect the event arguments or set `args.cancel` to `true` inside `beforeMove` to prevent the move operation.
* [`move`](https://ej2.syncfusion.com/javascript/documentation/api/file-manager#move) - Triggered after the server responds to the move request (including when the server reports items with the same name, before the duplicate-name prompt).

> `beforeMove` and `move` are not specific to the **Move** command: they also fire for Cut/Copy and Paste, and for drag and drop, with `isCopy` set to `true` for Copy. A handler that should only react to Move cannot tell the Move dialog apart from Cut and Paste.

Both events provide the following arguments:

|Argument|Description|
|----|----|
|cancel|Available in `beforeMove` only. Set to `true` to cancel the operation.|
|itemData|Details of the items being moved.|
|path|Current folder path.|
|targetPath|Destination folder path in `beforeMove`. In `move`, when using the Move dialog, `targetPath` reflects the source folder rather than the destination.|
|targetData|Details of the destination folder.|
|isCopy|Indicates whether the action is a copy. It is `false` for Move.|

See the API reference for the complete argument list.

## See also

* [Customization (toolbar and context menu)](./customization)
* [File Operations](./file-operations)
* [Drag and Drop](./drag-and-drop)
* [Localization](./localization)
