let rec;
onmessage=async e=>{
  try{
    if(e.data.base){
      const base=e.data.base,{FilesetResolver,GestureRecognizer}=await import(base+'/vision_bundle.mjs');
      rec=await GestureRecognizer.createFromOptions(await FilesetResolver.forVisionTasks(base+'/wasm'),{
        baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task',delegate:'CPU'},runningMode:'VIDEO'});
      postMessage({ready:true});
    }else{
      const r=rec.recognizeForVideo(e.data.frame,performance.now());e.data.frame.close();
      postMessage({h:r.landmarks[0],g:r.gestures[0]&&r.gestures[0][0]});
    }
  }catch(err){postMessage({error:String(err&&err.message||err)})}
};
