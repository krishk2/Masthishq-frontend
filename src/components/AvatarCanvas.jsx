import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

const AvatarCanvas = ({ isSpeaking, isProcessing, message }) => {
    const [imgFailed, setImgFailed] = useState(false);

    // Logic:
    // Idle/Loading (No Text) -> idle.gif
    // Speaking (Text Loaded) -> speaking.gif
    const avatarSrc = isSpeaking
        ? "/assets/speaking.gif"
        : "/assets/idle.gif";

    return (
        <div className="flex flex-col justify-center items-center h-full w-full bg-gray-900 overflow-hidden relative border-r border-white/5 select-none">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/20 to-black/80 z-0 pointer-events-none" />

            {/* Avatar Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full w-full p-4 sm:p-6">

                {/* Avatar Display Container */}
                <div className="relative w-full max-w-[280px] sm:max-w-lg aspect-square flex items-center justify-center">
                    {!imgFailed ? (
                        <img
                            key={avatarSrc}
                            src={avatarSrc}
                            alt="AI Companion Avatar"
                            onError={() => setImgFailed(true)}
                            className="max-h-full object-contain filter drop-shadow-[0_0_35px_rgba(124,58,237,0.35)] transition-all duration-300"
                        />
                    ) : (
                        /* Beautiful Animated Fallback Avatar */
                        <div className="relative flex flex-col items-center justify-center w-64 h-64 rounded-full bg-gradient-to-tr from-indigo-950 via-purple-900/50 to-slate-900 border border-purple-500/30 shadow-[0_0_50px_rgba(147,51,234,0.3)]">
                            <motion.div
                                animate={isSpeaking ? { scale: [1, 1.12, 1], rotate: [0, 2, -2, 0] } : isProcessing ? { scale: [1, 1.05, 1] } : { scale: [1, 1.02, 1] }}
                                transition={{ repeat: Infinity, duration: isSpeaking ? 0.8 : isProcessing ? 1.5 : 3, ease: "easeInOut" }}
                                className="w-40 h-40 rounded-full bg-gradient-to-br from-indigo-500 to-purple-700 flex items-center justify-center shadow-2xl relative"
                            >
                                {/* Holographic core */}
                                <div className="w-32 h-32 rounded-full bg-slate-950/80 flex items-center justify-center border border-indigo-400/30">
                                    <span className="text-5xl select-none">🧠</span>
                                </div>
                                {isSpeaking && (
                                    <div className="absolute inset-0 rounded-full border-2 border-green-400/60 animate-ping" />
                                )}
                            </motion.div>
                            <span className="mt-4 text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                                Masthishq Companion
                            </span>
                        </div>
                    )}
                </div>

                {/* Dynamic Status / Caption */}
                <div className="mt-8 relative w-full flex flex-col items-center space-y-4 min-h-[100px]">

                    {/* Status Badge */}
                    {isSpeaking ? (
                        <div className="px-4 py-1.5 bg-green-500/20 border border-green-500/50 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(34,197,94,0.3)] flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            <span className="text-green-400 text-xs font-bold tracking-widest uppercase">Speaking</span>
                        </div>
                    ) : isProcessing ? (
                        <div className="px-4 py-1.5 bg-purple-500/20 border border-purple-500/50 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.3)] flex items-center gap-2">
                            <div className="flex gap-1">
                                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce"></span>
                            </div>
                            <span className="text-purple-400 text-xs font-bold tracking-widest uppercase ml-1">Thinking</span>
                        </div>
                    ) : (
                        <div className="px-4 py-1.5 bg-blue-500/20 border border-blue-500/50 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(59,130,246,0.3)] flex items-center gap-2">
                            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Listening</span>
                        </div>
                    )}

                    {/* Dynamic Caption (Tooltip style) */}
                    <AnimatePresence mode='wait'>
                        {message && (
                            <motion.div
                                key={message}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="bg-black/60 backdrop-blur-md text-white text-center px-6 py-3 rounded-2xl border border-white/10 shadow-xl max-w-md"
                            >
                                <p className="text-sm font-medium leading-relaxed italic text-indigo-100">
                                    "{message}"
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default AvatarCanvas;
