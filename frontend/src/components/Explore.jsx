import { useState, useEffect } from "react";

function Explore() {

  const [activeTab, setActiveTab] = useState("webcam");
  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [webcamError, setWebcamError] = useState(false);


  const loadDetections = () => {

    fetch("http://127.0.0.1:5000/api/detections")

      .then((res) => res.json())

      .then((data) => {

        console.log("Detection Logs:", data);

        setLogs(data.detections || []);
        setTotal(data.total || 0);

      })

      .catch((err)=>{

        console.error(err);

      });

  };



  useEffect(()=>{


    if(activeTab==="logs"){

      loadDetections();


      const interval=setInterval(()=>{

        loadDetections();

      },5000);



      return ()=>clearInterval(interval);

    }


  },[activeTab]);





  return (

    <div

      style={{

        minHeight:"100vh",

        padding:"40px",

        color:"white"

      }}

    >


      <h1

        style={{

          textAlign:"center",

          fontSize:"48px",

          marginBottom:"40px"

        }}

      >

        OrbitCompute AI Explorer

      </h1>




      <div

        style={{

          display:"flex",

          gap:"30px"

        }}

      >




        {/* Sidebar */}


        <div

          style={{

            width:"260px",

            background:"rgba(0,0,0,0.45)",

            border:"1px solid #00BFFF",

            borderRadius:"15px",

            padding:"20px"

          }}

        >


          <button

            onClick={()=>setActiveTab("webcam")}

            style={buttonStyle(activeTab==="webcam")}

          >

            📷 Webcam Detection

          </button>



          <button

            onClick={()=>setActiveTab("video")}

            style={buttonStyle(activeTab==="video")}

          >

            🎥 Video Detection

          </button>




          <button

            onClick={()=>setActiveTab("logs")}

            style={buttonStyle(activeTab==="logs")}

          >

            📋 Logs

          </button>



        </div>






        {/* Main Content */}



        <div

          style={{

            flex:1,

            background:"rgba(0,0,0,0.45)",

            border:"1px solid #00BFFF",

            borderRadius:"15px",

            padding:"30px",

            minHeight:"600px"

          }}

        >





        {/* WEBCAM */}


        {
          activeTab==="webcam" &&

          <>

          <h2>

            📷 Live YOLOv11 Webcam Detection

          </h2>


          <p>

            Real-time object detection using YOLOv11 model.

          </p>



          {
            webcamError ?


            <div

            style={{

              marginTop:"30px",

              padding:"20px",

              background:"#550000",

              borderRadius:"10px"

            }}

            >

              ❌ Webcam stream not connected.
              <br/>
              Check Flask backend.

            </div>


            :



            <img

              src="http://127.0.0.1:5000/api/video_feed"

              alt="YOLO Webcam Stream"


              onError={()=>setWebcamError(true)}


              style={{

                width:"100%",

                maxWidth:"900px",

                marginTop:"25px",

                borderRadius:"12px",

                border:"2px solid #00BFFF"

              }}

            />


          }




          <button

          onClick={()=>{

            setWebcamError(false);

          }}

          style={{

            marginTop:"20px",

            padding:"10px 20px",

            borderRadius:"8px",

            cursor:"pointer",

            background:"#00BFFF",

            color:"white",

            border:"none"

          }}

          >

          🔄 Refresh Webcam

          </button>


          </>

        }






        {/* VIDEO */}



        {

        activeTab==="video" &&

        <>

        <h2>

          🎥 Video Detection

        </h2>


        <p>

        Upload video and run YOLOv11 detection.

        </p>



        <input

        type="file"

        accept="video/*"

        style={{

          marginTop:"30px",

          color:"white"

        }}

        />

        </>

        }







        {/* LOGS */}



        {

        activeTab==="logs" &&


        <>


        <h2>

          📋 Detection History

        </h2>


        <h3>

        Total Detections : {total}

        </h3>



        <p>

        🟢 Auto Refresh: Every 5 seconds

        </p>



        <table

        style={{

          width:"100%",

          marginTop:"25px",

          borderCollapse:"collapse",

          color:"white"

        }}

        >


        <thead>

        <tr style={{background:"#00BFFF"}}>


        <th style={cellStyle}>ID</th>

        <th style={cellStyle}>Satellite 1</th>

        <th style={cellStyle}>Satellite 2</th>

        <th style={cellStyle}>Distance</th>

        <th style={cellStyle}>Risk</th>

        <th style={cellStyle}>Priority</th>

        <th style={cellStyle}>Decision</th>

        <th style={cellStyle}>Time</th>


        </tr>

        </thead>




        <tbody>


        {

        logs.slice(0,20).map((log)=>(


        <tr key={log.id}>


        <td style={cellStyle}>{log.id}</td>

        <td style={cellStyle}>{log.satellite_1}</td>

        <td style={cellStyle}>{log.satellite_2}</td>

        <td style={cellStyle}>{log.distance}</td>

        <td style={cellStyle}>{log.collision_risk}</td>

        <td style={cellStyle}>{log.priority}</td>

        <td style={cellStyle}>{log.decision}</td>

        <td style={cellStyle}>{log.detected_at}</td>



        </tr>


        ))

        }


        </tbody>


        </table>


        </>

        }




        </div>



      </div>



    </div>

  );

}





function buttonStyle(active){

return{

width:"100%",

padding:"15px",

marginBottom:"15px",

borderRadius:"10px",

border:"none",

cursor:"pointer",

fontSize:"16px",

fontWeight:"bold",

background:active?"#00BFFF":"#1d1d1d",

color:"white"

};

}





const cellStyle={

border:"1px solid #00BFFF",

padding:"10px",

textAlign:"center"

};



export default Explore;