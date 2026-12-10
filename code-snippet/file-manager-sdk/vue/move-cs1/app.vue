<template>
    <div id="app">
        <ejs-filemanager id="file-manager" height="380px" :ajaxSettings="ajaxSettings" :toolbarSettings="toolbarSettings" :contextMenuSettings="contextMenuSettings" :beforeMove="onBeforeMove" :move="onMove">
        </ejs-filemanager>
    </div>
</template>
<script>

import { FileManagerComponent, DetailsView, NavigationPane, Toolbar } from "@syncfusion/ej2-vue-filemanager";

export default {
    name: "App",
    components: {
        "ejs-filemanager":FileManagerComponent,
    },
    data () {
        return {
            ajaxSettings:
            {
                url: "https://physical-service.syncfusion.com/api/FileManager/FileOperations",
                getImageUrl: "https://physical-service.syncfusion.com/api/FileManager/GetImage",
                uploadUrl: "https://physical-service.syncfusion.com/api/FileManager/Upload",
                downloadUrl: "https://physical-service.syncfusion.com/api/FileManager/Download"
            },
            // Move command in the toolbar
            toolbarSettings: {
                items: ['NewFolder', 'Upload', 'Cut', 'Copy', 'Paste', 'Move', 'Delete', 'Download', 'Rename', 'SortBy', 'Refresh', 'Selection', 'View', 'Details']
            },
            // Move command in the context menu
            contextMenuSettings: {
                file: ['Open', '|', 'Cut', 'Copy', 'Move', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],
                folder: ['Open', '|', 'Cut', 'Copy', 'Paste', 'Move', '|', 'Delete', 'Rename', 'Download', '|', 'Details'],
                layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', 'Upload', '|', 'Details', '|', 'SelectAll'],
                visible: true
            }
        };
    },
    provide: {
            filemanager: [DetailsView, NavigationPane, Toolbar]
    },
    methods: {
        // Triggers before the move operation starts.
        onBeforeMove: function(args){
            console.log('beforeMove triggered', {
                itemData: args.itemData,
                path: args.path,
                targetPath: args.targetPath,
                isCopy: args.isCopy
            });
            // Set args.cancel = true to prevent the move operation.
        },
        // Triggers after the move operation completes successfully.
        onMove: function(args){
            console.log('move triggered', {
                itemData: args.itemData,
                path: args.path,
                targetPath: args.targetPath,
                isCopy: args.isCopy
            });
        }
    }
}
</script>
<style>
    @import "../node_modules/@syncfusion/ej2-material3-theme/styles/file-manager/index.css";
</style>
