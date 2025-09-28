import React from "react";
import style from "./style";

function App() {
  return (
    <>
      <div>
        <p className={`${style.heading2} ${style.paddingX} bg-blue-300 `}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab fuga quod
          quos laboriosam incidunt provident officia, totam sunt dignissimos
          ipsum consequatur quo illum molestiae sed? Voluptatibus doloribus
          recusandae et atque.
        </p>
        <p className={`${style.paddingX}`}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor unde,
          ex cum necessitatibus, in blanditiis voluptates doloremque possimus
          animi fuga earum non culpa nam eum reiciendis molestiae perferendis
          voluptatibus odio.
        </p>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod
          accusantium voluptatibus sed earum error maiores ad impedit, incidunt
          doloribus, ipsam illum culpa eos aliquid quasi, iure id quos sapiente
          suscipit!
        </p>
      </div>
    </>
  );
}

export default App;
