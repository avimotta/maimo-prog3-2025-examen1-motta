'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Cantarell } from 'next/font/google';

export default function page() {
  const [showImage, setShowImage] = useState(false);

  const hobbies = [];

  return (
    <div className='max-w-[1200px] my-8 mx-auto pt-11'>
      <div class='grid'>
        <div class='image_container col_6 '>
          <h1>aVRIL mOTTA mARCOS</h1>
          <Image
            src={`/1Q4A1268.jpg`}
            alt={`avi`}
            width={500}
            height={750}
          />
          <p>hola! soy avi y como esto no es el mensaje del commit puedo pedir que tengas piedad, lean!!! broma. una de mis cualidades es que soy graciosa, ah re poco humilde. y otra es que amo cantar, actuar y todo lo artístico pero también me gusta programar (cuando me salen las cosas). ojalá se vea esto porque ahora me quedé en blanco y no me acuerdo cómo usar el Link, ayuda.</p>
        </div>
      </div>
    </div>
  );
}
