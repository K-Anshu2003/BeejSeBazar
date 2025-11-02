import React, { useState } from 'react';

const PlantDiseaseDetector = () => {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);

  const handleCapture = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        const video = document.createElement('video');
        video.srcObject = stream;
        video.autoplay = true;
        video.className = 'hidden';
        document.body.appendChild(video);

        video.onloadedmetadata = () => {
          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageDataURL = canvas.toDataURL('image/jpeg');

          setImage(imageDataURL);
          stream.getTracks().forEach(track => track.stop());
          document.body.removeChild(video);

          // Placeholder for backend API call
          // uploadImageToBackend(imageDataURL);
        };
      } catch (err) {
        console.error("Error accessing camera: ", err);
        alert("Could not access the camera. Please grant permission.");
      }
    } else {
      alert("getUserMedia not supported on this browser!");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        // uploadImageToBackend(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        // uploadImageToBackend(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // const uploadImageToBackend = async (imageData) => {
  //   try {
  //     const response = await fetch('/api/detect-disease', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({ image: imageData }),
  //     });
  //     const data = await response.json();
  //     setResult(data);
  //   } catch (error) {
  //     console.error("Error detecting disease:", error);
  //     setResult({ error: "Could not detect disease. Please try again." });
  //   }
  // };

  return (
    <div className="w-[7000px] p-6 h-[500px] bg-gradient-to-br from-green-300 via-green-500 to-green-700 font-sans">
      <div className="bg-white bg-opacity-95 p-10 md:p-14 rounded-3xl shadow-2xl w-full h-[450px] text-center">
        <h1 className="text-5xl font-extrabold text-green-800 mb-4 tracking-tight">
          🌿 Plant Disease Detector
        </h1>
        <p className="text-lg text-gray-700 mb-10">
          Upload or capture a plant image to detect possible diseases.
        </p>

        <div className="flex flex-col md:flex-row gap-6 mb-8 justify-center">
          <button
            onClick={handleCapture}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-xl transition-transform duration-300 transform hover:scale-105 shadow-lg"
          >
            📸 Take a Photo
          </button>
          <label
            htmlFor="file-upload"
            className="flex-1 bg-white border-2 border-green-600 text-green-600 font-bold py-4 px-6 rounded-xl cursor-pointer transition-transform duration-300 transform hover:scale-105 shadow-lg"
          >
            📂 Choose a File
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="border-2 border-dashed border-green-400 text-green-700 p-12 rounded-xl mb-8 transition-colors duration-300 hover:border-green-600 bg-green-50"
        >
          <p className="font-medium">Or drag and drop an image here</p>
        </div>

        {image && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-green-700 mb-4 border-b-2 border-green-500 pb-2">
              🌱 Image Preview
            </h2>
            <img
              src={image}
              alt="Selected plant"
              className="w-full max-w-3xl h-auto rounded-xl shadow-xl mx-auto"
            />
          </div>
        )}

        {result && (
          <div className="mt-10 text-left bg-gray-100 p-8 rounded-xl shadow-inner">
            <h2 className="text-2xl font-bold text-green-700 mb-4 border-b-2 border-green-500 pb-2">
              🧪 Detection Result
            </h2>
            {result.error ? (
              <p className="text-red-600 font-bold">{result.error}</p>
            ) : (
              <div className="space-y-2 text-gray-800">
                <p><span className="font-bold">Disease:</span> {result.diseaseName}</p>
                <p><span className="font-bold">Confidence:</span> {result.confidence}%</p>
                <p><span className="font-bold">Suggestions:</span> {result.suggestions}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantDiseaseDetector;