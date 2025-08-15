import React, { useEffect, useRef, useState } from 'react';
import { User } from '../../types';
import { MicrophoneIcon, MicrophoneSlashIcon, VideoCameraIcon, VideoCameraSlashIcon, PhoneXMarkIcon } from '../Icons';

interface VideoCallPageProps {
  userToCall: User;
  onEndCall: () => void;
}

const VideoCallPage: React.FC<VideoCallPageProps> = ({ userToCall, onEndCall }) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const localStreamRef = useRef<MediaStream | null>(null);

  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [callStatus, setCallStatus] = useState(`Calling ${userToCall.name}...`);

  useEffect(() => {
    const startMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        localStreamRef.current = stream;
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
        // Simulate call connection
        setTimeout(() => setCallStatus('Connected'), 2000);
      } catch (err) {
        console.error("Error accessing media devices.", err);
        alert("Could not access camera and microphone. Please check permissions.");
        onEndCall();
      }
    };

    startMedia();

    return () => {
      localStreamRef.current?.getTracks().forEach(track => track.stop());
    };
  }, [onEndCall]);

  const toggleMic = () => {
    localStreamRef.current?.getAudioTracks().forEach(track => {
      track.enabled = !track.enabled;
    });
    setIsMicMuted(prev => !prev);
  };

  const toggleCamera = () => {
    localStreamRef.current?.getVideoTracks().forEach(track => {
      track.enabled = !track.enabled;
    });
    setIsCameraOff(prev => !prev);
  };

  return (
    <div className="fixed inset-0 bg-gray-900 text-white flex flex-col z-50">
      {/* Remote Video (Placeholder) */}
      <div className="relative flex-grow flex items-center justify-center bg-black">
        <div className="absolute text-center">
            <img src={userToCall.profilePictureUrl} alt={userToCall.name} className="w-32 h-32 rounded-full mx-auto border-4 border-gray-700 object-cover" />
            <p className="mt-4 text-2xl font-semibold">{userToCall.name}</p>
            <p className="text-gray-400">{callStatus}</p>
        </div>
      </div>

      {/* Local Video */}
      <video
        ref={localVideoRef}
        autoPlay
        playsInline
        muted
        className={`absolute top-4 right-4 w-32 h-48 sm:w-40 sm:h-56 md:w-48 md:h-64 object-cover rounded-lg shadow-lg border-2 border-gray-600 transition-opacity duration-300 ${isCameraOff ? 'opacity-0' : 'opacity-100'}`}
      ></video>
      <div className={`absolute top-4 right-4 w-32 h-48 sm:w-40 sm:h-56 md:w-48 md:h-64 bg-black flex items-center justify-center rounded-lg shadow-lg border-2 border-gray-600 transition-opacity duration-300 ${!isCameraOff ? 'opacity-0' : 'opacity-100'}`}>
        <p className="text-sm">Camera Off</p>
      </div>


      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-4 flex justify-center items-center space-x-4">
        <button
          onClick={toggleMic}
          className={`p-3 rounded-full transition-colors ${isMicMuted ? 'bg-white text-black' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
          aria-label={isMicMuted ? 'Unmute microphone' : 'Mute microphone'}
        >
          {isMicMuted ? <MicrophoneSlashIcon /> : <MicrophoneIcon />}
        </button>
        <button
          onClick={toggleCamera}
          className={`p-3 rounded-full transition-colors ${isCameraOff ? 'bg-white text-black' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
          aria-label={isCameraOff ? 'Turn camera on' : 'Turn camera off'}
        >
          {isCameraOff ? <VideoCameraSlashIcon /> : <VideoCameraIcon />}
        </button>
        <button
          onClick={onEndCall}
          className="p-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
          aria-label="End call"
        >
          <PhoneXMarkIcon />
        </button>
      </div>
    </div>
  );
};

export default VideoCallPage;