---
layout: post
title: Move in JavaScript File Manager | Syncfusion
description: Learn how to move files and folders with the Move command in the JavaScript File Manager, and how to configure it and handle the beforeMove and move events.
control: File Manager
platform: file-manager-sdk
publishingplatform: file-manager-sdk
documentation: ug
domainurl: https://help.syncfusion.com/file-manager-sdk
appliesto: UI Component Suite, File Manager SDK
---

# Move in JavaScript File Manager

The **Move** command relocates the selected files and folders to a destination folder that you choose in a **Move** dialog. Unlike Cut and Paste, you do not have to navigate to the destination first: you pick the destination folder in the dialog and confirm. Move works on files, folders, and multiple selected items, and is available from the toolbar and the context menu.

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

Move is included in the default toolbar items and in the default context menu for files and folders. To show or hide it, add or remove `Move` in the [`toolbarSettings.items`](../api/file-manager#toolbarsettings), [`contextMenuSettings.file`](../api/file-manager#contextmenusettings), and `contextMenuSettings.folder` properties.

{% if page.publishingplatform == "typescript" %}

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/file-manager-sdk/javascript/move-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/file-manager-sdk/javascript/move-cs1/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/file-manager-sdk/javascript/move-cs1/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/file-manager-sdk/javascript/move-cs1" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/file-manager-sdk/javascript/move-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/file-manager-sdk/javascript/move-cs1/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/file-manager-sdk/javascript/move-cs1/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/file-manager-sdk/javascript/move-cs1" %}
{% endif %}

## Events

* [`beforeMove`](../api/file-manager#beforemove) - Triggered before the move operation starts. Inspect the event arguments or set `args.cancel` to `true` inside `beforeMove` to prevent the move operation.
* [`move`](../api/file-manager#move) - Triggered after the server responds to the move request (including when the server reports items with the same name, before the duplicate-name prompt).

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

See the API reference for the complete argument list. In the sample above, both `beforeMove` and `move` log their event arguments to the console so you can verify the event lifecycle.

## Localization

The following keys customize the Move texts and the duplicate-name prompt. See [Localization](./localization) for the other keys.

|Key|Default text|
|----|----|
|Move|Move|
|Tooltip-Move|Move|
|Header-Move|Move {0} item to {1}|
|Button-Move|Move|
|Move-Folder-Empty|No folders available|
|Header-Duplicate|File/Folder exists|
|Content-Duplicate-Single|Moving 1 item from {0} to {1}.|
|Content-Duplicate-Single-Detail|The destination already has a file named {0}.|
|Content-Duplicate-Multiple|Moving {0} items from {1} to {2}.|
|Content-Duplicate-Multiple-Detail|The destination contains {0} files with identical names.|
|Button-MoveAndRename|Move and rename|
|Button-Skip|Skip|
|Button-Cancel|Cancel|

## Notes and limitations

> The **Move** button in the dialog is unavailable for the item itself, its sub folders, and its current folder.

> Move is applied in the File Manager after the server returns a successful response; if the server fails the operation, an error dialog is shown.

## See also

* [Customization (toolbar and context menu)](./customization)
* [File Operations](./file-operations)
* [Drag and Drop](./drag-and-drop)
* [Localization](./localization)
