// inject feature modules of the File Manager
ej.filemanager.FileManager.Inject(ej.filemanager.DetailsView, ej.filemanager.Toolbar, ej.filemanager.NavigationPane);

var hostUrl = 'https://physical-service.syncfusion.com/';
// initialize File Manager control with the Move command in the toolbar and context menu
var filemanagerInstance = new ej.filemanager.FileManager({
    ajaxSettings: {
        url: hostUrl + 'api/FileManager/FileOperations',
        getImageUrl: hostUrl + 'api/FileManager/GetImage',
        uploadUrl: hostUrl + 'api/FileManager/Upload',
        downloadUrl: hostUrl + 'api/FileManager/Download'
    },
    toolbarSettings: {
        items: ['NewFolder', 'Upload', 'Cut', 'Copy', 'Paste', 'Move', 'Delete', 'Download', 'Rename', 'SortBy', 'Refresh', 'Selection', 'View', 'Details']
    },
    contextMenuSettings: {
        file: ['Open', '|', 'Cut', 'Copy', 'Move', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],
        folder: ['Open', '|', 'Cut', 'Copy', 'Paste', 'Move', '|', 'Delete', 'Rename', 'Download', '|', 'Details'],
        layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', 'Upload', '|', 'Details', '|', 'SelectAll'],
        visible: true
    },
    beforeMove: onBeforeMove,
    move: onMove,
    height: '380px'
});

// render initialized File Manager
filemanagerInstance.appendTo('#filemanager');

// Triggers before the move operation starts.
function onBeforeMove(args) {
    console.log('beforeMove triggered', {
        itemData: args.itemData,
        path: args.path,
        targetPath: args.targetPath,
        isCopy: args.isCopy
    });
    // Set args.cancel = true to prevent the move operation.
}
// Triggers after the move operation completes successfully.
function onMove(args) {
    console.log('move triggered', {
        itemData: args.itemData,
        path: args.path,
        targetPath: args.targetPath,
        isCopy: args.isCopy
    });
}
