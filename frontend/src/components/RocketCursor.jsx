import { useEffect, useState } from "react";

function RocketCursor() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });


  useEffect(() => {

    const moveRocket = (e) => {

      setPosition({
        x: e.clientX,
        y: e.clientY,
      });

    };


    window.addEventListener("mousemove", moveRocket);


    return () => {
      window.removeEventListener("mousemove", moveRocket);
    };


  }, []);



  return (

    <div
      className="rocket-cursor"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
<div className="rocket">
  🚀
</div>

<div className="rocket-vapor">
  <span></span>
  <span></span>
  <span></span>
</div>

    </div>

  );

}


export default RocketCursor;