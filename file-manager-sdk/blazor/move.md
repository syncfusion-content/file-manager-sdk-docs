---
layout: post
title: Move in Blazor File Manager | Syncfusion
description: Learn how to move files and folders with the Move command in the Blazor File Manager, and how to configure it and handle the ItemsMoving and ItemsMoved events.
control: File Manager
platform: file-manager-sdk
documentation: ug
appliesto: UI Component Suite, File Manager SDK
---

# Move in Blazor File Manager

The **Move** command relocates the selected files and folders to a destination folder that you choose in a **Move** dialog. Unlike Cut and Paste, you do not have to navigate to the destination first: you pick the destination folder in the dialog and confirm. Move works on files, folders, and multiple selected items, and is available from the toolbar and the context menu.

## How Move works

1. Select one or more files or folders.
2. Choose **Move** from the toolbar or from the context menu.
3. In the **Move** dialog, select the destination folder.
4. Click **Move**. The items appear in the destination folder.

* The **Move** toolbar item appears only when at least one item is selected.
* Move is not available when the selected items come from different parent folders. The toolbar item is disabled.

The following behavior applies in the dialog:

* The **Move** button is unavailable when the selected destination is not valid: the item itself, one of its sub folders, or the folder that already contains it.
* The dialog has a **Back** button for going up one folder. It is disabled at the root.
* The dialog header follows the current folder, for example "Move {0} item to {1}". The item itself and its sub folders are shown as disabled in the tree.
* If the destination already has items with the same name, a duplicate-name prompt appears:
  * One conflicting name shows "The destination already has a file named X."
  * Several conflicts show "The destination contains N files with identical names."
  * **Move and rename** and **Skip** apply to all conflicts at once, and the footer has only **Cancel**.
* If the dialog has no folders to show, it displays the message "No folders available".

> When [FileManagerAjaxSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.FileManager.FileManagerAjaxSettings.html) is used, the file service provider must support the [`move`](./file-operations#moving-files-and-folders) file operation. See [File Operations](./file-operations) for the request and response details. In flat-data mode (`OnRead`), the component handles the duplicate check itself.

## Configuration

Move is included in the default toolbar items and in the default context menu for files and folders. To show or hide it, add or remove `Move` in the [ToolbarItems](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.FileManager.FileManagerToolbarSettings.html#Syncfusion_Blazor_FileManager_FileManagerToolbarSettings_ToolbarItems) of `FileManagerToolbarSettings`, and in the `File` and `Folder` properties of [FileManagerContextMenuSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.FileManager.FileManagerContextMenuSettings.html).

```cshtml

@using Syncfusion.Blazor.FileManager

<SfFileManager TValue="FileManagerDirectoryContent">
    <FileManagerAjaxSettings Url="https://physical-service.syncfusion.com/api/FileManager/FileOperations"
                             UploadUrl="https://physical-service.syncfusion.com/api/FileManager/Upload"
                             DownloadUrl="https://physical-service.syncfusion.com/api/FileManager/Download"
                             GetImageUrl="https://physical-service.syncfusion.com/api/FileManager/GetImage">
    </FileManagerAjaxSettings>
    <FileManagerToolbarSettings ToolbarItems="@Items"></FileManagerToolbarSettings>
    <FileManagerContextMenuSettings File="@FileItems" Folder="@FolderItems"></FileManagerContextMenuSettings>
</SfFileManager>

@code {
    private List<ToolBarItemModel> Items = new List<ToolBarItemModel>()
    {
        new ToolBarItemModel() { Name = "NewFolder" },
        new ToolBarItemModel() { Name = "Upload" },
        new ToolBarItemModel() { Name = "Cut" },
        new ToolBarItemModel() { Name = "Copy" },
        new ToolBarItemModel() { Name = "Paste" },
        new ToolBarItemModel() { Name = "Move" },
        new ToolBarItemModel() { Name = "Delete" },
        new ToolBarItemModel() { Name = "Download" },
        new ToolBarItemModel() { Name = "Rename" },
        new ToolBarItemModel() { Name = "SortBy" },
        new ToolBarItemModel() { Name = "Refresh" },
        new ToolBarItemModel() { Name = "Selection" },
        new ToolBarItemModel() { Name = "View" },
        new ToolBarItemModel() { Name = "Details" }
    };
    public string[] FileItems = new string[] { "Open", "|", "Cut", "Copy", "Move", "|", "Delete", "Download", "Rename", "|", "Details" };
    public string[] FolderItems = new string[] { "Open", "|", "Cut", "Copy", "Paste", "Move", "|", "Delete", "Rename", "Download", "|", "Details" };
}

```

## Events

The events are bound to the Blazor File Manager using the **FileManagerEvents** component, which requires the **TValue** to be provided. See [Toolbar](./toolbar#events) for details.

* [ItemsMoving](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.FileManager.FileManagerEvents-1.html#Syncfusion_Blazor_FileManager_FileManagerEvents_1_ItemsMoving) - Triggered before the move operation starts. Inspect the event arguments or set `args.Cancel` to `true` inside `ItemsMoving` to prevent the move operation.
* [ItemsMoved](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.FileManager.FileManagerEvents-1.html#Syncfusion_Blazor_FileManager_FileManagerEvents_1_ItemsMoved) - Triggered after the move operation completes.

> `ItemsMoving` and `ItemsMoved` are not specific to the **Move** command: they also fire for Cut/Copy and Paste, and for drag and drop, with `IsCopy` set to `true` for Copy. A handler that should only react to Move cannot tell the Move dialog apart from Cut and Paste.

[ItemsMoving](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.FileManager.ItemsMoveEventArgs-1.html) provides the following arguments:

|Argument|Description|
|----|----|
|Cancel|Set to `true` to cancel the operation.|
|Files|Details of the items being moved.|
|Path|Current folder path.|
|TargetPath|Destination folder path. It can be `null` for some operations.|
|TargetData|Details of the destination folder.|
|IsCopy|Indicates whether the action is a copy. It is `false` for Move.|
|RenameFiles|Names of the items to rename when the destination has items with the same name.|
|Response|Response of the file operation.|

[ItemsMoved](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.FileManager.ItemsMovedEventArgs-1.html) provides the details of the moved items in its `Files` argument. See the API reference for the complete argument list.

```cshtml

@using Syncfusion.Blazor.FileManager

<SfFileManager TValue="FileManagerDirectoryContent">
    <FileManagerAjaxSettings Url="https://physical-service.syncfusion.com/api/FileManager/FileOperations"
                             UploadUrl="https://physical-service.syncfusion.com/api/FileManager/Upload"
                             DownloadUrl="https://physical-service.syncfusion.com/api/FileManager/Download"
                             GetImageUrl="https://physical-service.syncfusion.com/api/FileManager/GetImage">
    </FileManagerAjaxSettings>
    <FileManagerEvents TValue="FileManagerDirectoryContent" ItemsMoving="OnItemsMoving" ItemsMoved="OnItemsMoved"></FileManagerEvents>
</SfFileManager>

@code {
    // Triggers before the move operation starts.
    public void OnItemsMoving(ItemsMoveEventArgs<FileManagerDirectoryContent> args)
    {
        Console.WriteLine($"ItemsMoving triggered. Path: {args.Path}, TargetPath: {args.TargetPath}, IsCopy: {args.IsCopy}, Items: {args.Files?.Count}");
        // Set args.Cancel = true to prevent the move operation.
    }

    // Triggers after the move operation completes.
    public void OnItemsMoved(ItemsMovedEventArgs<FileManagerDirectoryContent> args)
    {
        Console.WriteLine($"ItemsMoved triggered. Items: {args.Files?.Count}");
    }
}

```

## Localization

The Move dialog texts (`Header-Move`, `Button-Move`, `Move-Folder-Empty`) are localizable. The sentences in the duplicate-name prompt are fixed English text and cannot be localized.

## Notes and limitations

> The **Move** button in the dialog is unavailable for the item itself, its sub folders, and its current folder.

> When [FileManagerAjaxSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.FileManager.FileManagerAjaxSettings.html) is used, the service must support the move operation. In flat-data mode (`OnRead`), the component handles the duplicate check itself. If the operation fails, an error dialog is shown.

## See also

* [Toolbar](./toolbar)
* [Context Menu](./context-menu)
* [File Operations](./file-operations)
* [Drag and Drop](./drag-and-drop)
