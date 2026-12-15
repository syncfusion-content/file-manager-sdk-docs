import { DetailsView, FileManagerComponent, Inject, NavigationPane, Toolbar } from '@syncfusion/ej2-react-filemanager';
import * as React from 'react';
function App() {
    let fileObj;
    let hostUrl = "https://physical-service.syncfusion.com/";
    let height = "380px";
    let ajaxSettings = {
        downloadUrl: hostUrl + 'api/FileManager/Download',
        getImageUrl: hostUrl + "api/FileManager/GetImage",
        uploadUrl: hostUrl + 'api/FileManager/Upload',
        url: hostUrl + "api/FileManager/FileOperations"
    };
    // Move command in the toolbar
    let toolbarSettings = {
        items: ['NewFolder', 'Upload', 'Cut', 'Copy', 'Paste', 'Move', 'Delete', 'Download', 'Rename', 'SortBy', 'Refresh', 'Selection', 'View', 'Details']
    };
    // Move command in the context menu
    let contextMenuSettings = {
        file: ['Open', '|', 'Cut', 'Copy', 'Move', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],
        folder: ['Open', '|', 'Cut', 'Copy', 'Paste', 'Move', '|', 'Delete', 'Rename', 'Download', '|', 'Details'],
        layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', 'Upload', '|', 'Details', '|', 'SelectAll'],
        visible: true
    };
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
    return (<div>
      <div className="control-section">
          <FileManagerComponent ref={s => (fileObj = s)} id="file" height={height} ajaxSettings={ajaxSettings} toolbarSettings={toolbarSettings} contextMenuSettings={contextMenuSettings} beforeMove={onBeforeMove.bind(this)} move={onMove.bind(this)}>
              <Inject services={[NavigationPane, DetailsView, Toolbar]}/>
          </FileManagerComponent>
      </div>
  </div>);
}
export default App;
