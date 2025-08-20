import React from "react";
import Resize from "./Resize";

const WithoutDesign = () => {
  const isPortrait = Resize();

  return (
    <div>
      {isPortrait ? (
        <div style={{ fontSize: '28px', textAlign: 'center', margin: '220px' }}>
          Работы пока не загружены
        </div>)
        :
        (<div style={{ fontSize: '20px', textAlign: 'center', margin: '20 vw 5vw' }}>
          Работы пока не загружены
        </div>)
      }
    </div>
  );
};

export default WithoutDesign;