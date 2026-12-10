<template>
    <div id="app">
        <ejs-filemanager id="file-manager" height="380px" :ajaxSettings="ajaxSettings" :toolbarSettings="toolbarSettings" :contextMenuSettings="contextMenuSettings" :beforeMove="onBeforeMove" :move="onMove">
        </ejs-filemanager>
    </div>
</template>
<script setup>
import { provide } from "vue";

import { FileManagerComponent as EjsFilemanager, DetailsView, NavigationPane, Toolbar } from "@syncfusion/ej2-vue-filemanager";

const ajaxSettings =
{
    url: "https://physical-service.syncfusion.com/api/FileManager/FileOperations",
    getImageUrl: "https://physical-service.syncfusion.com/api/FileManager/GetImage",
    uploadUrl: "https://physical-service.syncfusion.com/api/FileManager/Upload",
    downloadUrl: "https://physical-service.syncfusion.com/api/FileManager/Download"
};
// Move command in the toolbar
const toolbarSettings = {
    items: ['NewFolder', 'Upload', 'Cut', 'Copy', 'Paste', 'Move', 'Delete', 'Download', 'Rename', 'SortBy', 'Refresh', 'Selection', 'View', 'Details']
};
// Move command in the context menu
const contextMenuSettings = {
    file: ['Open', '|', 'Cut', 'Copy', 'Move', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],
    folder: ['Open', '|', 'Cut', 'Copy', 'Paste', 'Move', '|', 'Delete', 'Rename', 'Download', '|', 'Details'],
    layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', 'Upload', '|', 'Details', '|', 'SelectAll'],
    visible: true
};
// Triggers before the move operation starts.
const onBeforeMove = function(args){
    console.log('beforeMove triggered', {
        itemData: args.itemData,
        path: args.path,
        targetPath: args.targetPath,
        isCopy: args.isCopy
    });
    // Set args.cancel = true to prevent the move operation.
};
// Triggers after the move operation completes successfully.
const onMove = function(args){
    console.log('move triggered', {
        itemData: args.itemData,
        path: args.path,
        targetPath: args.targetPath,
        isCopy: args.isCopy
    });
};

provide('filemanager',  [DetailsView, NavigationPane, Toolbar]);

</script>
<style>
    @import "../node_modules/@syncfusion/ej2-material3-theme/styles/file-manager/index.css";
</style>
