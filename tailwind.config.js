/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      colors: {
        sky: {
          dawn: '#a8edea',
          dusk: '#fed6e3',
        },
        glass: 'rgba(255,255,255,0.15)',
        xp: {
          from: '#7c3aed',
          to: '#a78bfa',
        },
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        breatheIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0.6' },
          '100%': { transform: 'scale(1.3)', opacity: '1' },
        },
        breatheOut: {
          '0%': { transform: 'scale(1.3)', opacity: '1' },
          '100%': { transform: 'scale(0.8)', opacity: '0.6' },
        },
        xpPop: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-60px) scale(1.2)', opacity: '0' },
        },
        pixelBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        cloudDrift: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(120px)' },
        },
        questComplete: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '60%': { transform: 'scale(1.1)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        idle: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(0.97)' },
        },
        narratorSlide: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        dotPulse: {
          '0%, 80%, 100%': { transform: 'scale(0)', opacity: '0.3' },
          '40%': { transform: 'scale(1)', opacity: '1' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.15' },
          '50%': { opacity: '1' },
        },
        birdFly: {
          from: { transform: 'translateX(-80px)' },
          to: { transform: 'translateX(calc(100vw + 80px))' },
        },
        firefly: {
          '0%, 100%': { opacity: '0' },
          '30%, 70%': { opacity: '0.9' },
          '50%': { opacity: '0.3' },
        },
        waterGlimmer: {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'breathe-in': 'breatheIn 4s ease-in-out forwards',
        'breathe-out': 'breatheOut 4s ease-in-out forwards',
        'xp-pop': 'xpPop 1.2s ease-out forwards',
        'pixel-bounce': 'pixelBounce 0.5s steps(2) infinite',
        shimmer: 'shimmer 2s linear infinite',
        'cloud-drift': 'cloudDrift 20s linear infinite',
        'quest-complete': 'questComplete 0.5s ease-out forwards',
        idle: 'idle 2s steps(2) infinite',
        'narrator-slide': 'narratorSlide 0.3s ease-out forwards',
        'dot-pulse': 'dotPulse 1.2s ease-in-out infinite',
        twinkle: 'twinkle 2.5s ease-in-out infinite',
        'bird-fly': 'birdFly 14s linear infinite',
        firefly: 'firefly 3s ease-in-out infinite',
        'water-shimmer': 'waterGlimmer 2s ease-in-out infinite',
      },
      backdropBlur: {
        glass: '12px',
      },
    },
  },
  plugins: [],
}
