---
layout: post
title: Flat Data in Vue File Manager | Syncfusion
description: Learn how to load flat JSON data in the Vue File Manager without a service provider, using local data structures to render folders and files.
control: File Manager
platform: file-manager-sdk
documentation: ug
domainurl: https://help.syncfusion.com/file-manager-sdk
appliesto: UI Component Suite, File Manager SDK
---

# Flat Data in Vue File Manager

The File Manager uses a flat data JSON as an array of objects for rendering, eliminating the need to define [ajaxSettings](https://ej2.syncfusion.com/vue/documentation/api/file-manager#ajaxsettings) url. To load a folder data as an array of objects, use the [Vue File Manager](https://www.syncfusion.com/vue-components/vue-file-manager) component [fileSystemData](https://ej2.syncfusion.com/vue/documentation/api/file-manager#filesystemdata) property with a type of [fileData](https://ej2.syncfusion.com/vue/documentation/api/file-manager/fileData) interface. This means you no longer need to use a separate service provider, as you can integrate services like Google, Amazon, Azure, and others directly into your code using the FileManager's action events.

**Event Information**

Event Name | Description
 ---  | ---
[beforeDelete](https://ej2.syncfusion.com/vue/documentation/api/file-manager#beforedelete) | This event is triggered before the deletion of a file or folder occurs. It can be utilized to prevent the deletion of specific files or folders. Any actions, such as displaying a spinner for deletion, can be implemented here.
[delete](https://ej2.syncfusion.com/vue/documentation/api/file-manager#delete) | This event is triggered after the file or folder is deleted successfully. The deleted file or folder details can be retrieved here. Additionally, custom elements' visibility can be managed here based on the application's use case.
[beforeFolderCreate](https://ej2.syncfusion.com/vue/documentation/api/file-manager#beforefoldercreate) | This event is triggered before a folder is created. It allows for the restriction of folder creation based on the application's use case.
[folderCreate](https://ej2.syncfusion.com/vue/documentation/api/file-manager#foldercreate) | This event is triggered when a folder is successfully created. It provides an opportunity to retrieve details about the newly created folder.
[search](https://ej2.syncfusion.com/vue/documentation/api/file-manager#search) | This event is triggered when a search action occurs in the search bar of the [Vue File Manager](https://www.syncfusion.com/vue-components/vue-file-manager) component. It is triggered for each character entered in the search input during the search process.
[beforeRename](https://ej2.syncfusion.com/vue/documentation/api/file-manager#beforerename) | This event is triggered when a file or folder is about to be renamed. It allows for the restriction of the rename action for specific folders or files by utilizing the cancel option.
[rename](https://ej2.syncfusion.com/vue/documentation/api/file-manager#rename) | This event is triggered when a file or folder is successfully renamed. It provides an opportunity to fetch details about the renamed file.
[beforeMove](https://ej2.syncfusion.com/vue/documentation/api/file-manager#beforemove) | This event is triggered when a file or folder begins to move from its current path through a copy/cut and paste action.
[move](https://ej2.syncfusion.com/vue/documentation/api/file-manager#move) | This event is triggered when a file or folder is pasted into the destination path.

## Local data

The FileManager can be populated with local data that contains the array of [fileData](https://ej2.syncfusion.com/vue/documentation/api/file-manager/fileData) interface objects with [parentId](https://ej2.syncfusion.com/vue/documentation/api/file-manager/fileData#parentid) mapping.

To render the root-level folder, specify the `parentId` as null, or there is no need to specify the `parentId` in the array of `fileData` interface objects.

In addition to [parentId](https://ej2.syncfusion.com/vue/documentation/api/file-manager/fileData#parentid), the following properties of the [fileData](https://ej2.syncfusion.com/vue/documentation/api/file-manager/fileData) interface are used to maintain and render the folder hierarchy correctly:

* [hasChild](https://ej2.syncfusion.com/vue/documentation/api/file-manager/fileData#haschild) - Indicates whether a folder contains child folders and determines whether the expand/collapse icon is displayed in the navigation pane. Setting this to `true` renders the expand arrow next to the folder node in the tree view; set it to `false` (or omit) for leaf folders and folders containing only files.
* [filterPath](https://ej2.syncfusion.com/vue/documentation/api/file-manager/fileData#filterpath) - Specifies the parent folder path used to organize and filter items within the hierarchy.
* [isFile](https://ej2.syncfusion.com/vue/documentation/api/file-manager/fileData#isfile) - Indicates whether the item represents a file (`true`) or a folder (`false`).


{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/file-manager-sdk/vue/flat-data-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/file-manager-sdk/vue/flat-data-cs1" %}

