const FORMATS=["EAN_13","EAN_8","UPC_A","UPC_E","CODE_128","QR_CODE"];
export async function createScanner(video, onCode) {
  const {BrowserMultiFormatReader,BarcodeFormat,DecodeHintType}=await import("https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/+esm");
  const hints=new Map([[DecodeHintType.POSSIBLE_FORMATS,FORMATS.map(f=>BarcodeFormat[f])]]);
  const reader=new BrowserMultiFormatReader(hints);
  const devices=await BrowserMultiFormatReader.listVideoInputDevices();
  const camera=devices.find(d=>/back|rear|environment/i.test(d.label))||devices[devices.length-1];
  if(!camera) throw new Error("No camera was found. Enter the barcode manually.");
  const controls=await reader.decodeFromVideoDevice(camera.deviceId,video,(result)=>{if(result)onCode(result.getText(),result.getBarcodeFormat());});
  return {controls,devices,formats:FORMATS};
}
