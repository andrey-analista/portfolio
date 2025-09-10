import { createSignal, onMount } from 'solid-js';

function Home() {
  const [mounted, setMounted] = createSignal(false);

  onMount(() => {
    setMounted(true);
  });

  return (
    <main class="min-h-screen flex items-center justify-center p-4 relative">
      <div class={`liquid-card max-w-4xl w-full text-center transform transition-all duration-1000 ${
        mounted() ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        
        {/* Hero Section */}
        <div class="mb-12">
          <h1 class="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-cyber bg-clip-text text-transparent animate-liquid-float">
            Bem-vindo
          </h1>
          <p class="text-xl md:text-2xl text-white/80 mb-8 font-light">
            ao meu mundo digital
          </p>
          
          {/* Neon Divider */}
          <div class="w-32 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full neon-glow mb-8"></div>
        </div>

        {/* Interactive Elements */}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div class="liquid-card group cursor-pointer">
            <div class="text-4xl mb-4 group-hover:animate-neon-pulse">🚀</div>
            <h3 class="text-xl font-semibold text-white mb-2">Projetos</h3>
            <p class="text-white/70">Explore meus trabalhos</p>
          </div>
          
          <div class="liquid-card group cursor-pointer">
            <div class="text-4xl mb-4 group-hover:animate-neon-pulse">💡</div>
            <h3 class="text-xl font-semibold text-white mb-2">Sobre</h3>
            <p class="text-white/70">Conheça minha jornada</p>
          </div>
          
          <div class="liquid-card group cursor-pointer">
            <div class="text-4xl mb-4 group-hover:animate-neon-pulse">📬</div>
            <h3 class="text-xl font-semibold text-white mb-2">Contato</h3>
            <p class="text-white/70">Vamos conversar</p>
          </div>
        </div>

        {/* CTA Button */}
        <button class="liquid-button bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold text-lg px-8 py-4">
          Explorar Portfolio
        </button>
      </div>

      {/* Floating Elements */}
      <div class="absolute top-10 left-10 w-20 h-20 bg-accent-cyber/20 rounded-full blur-xl animate-liquid-float"></div>
      <div class="absolute bottom-10 right-10 w-32 h-32 bg-accent-hot/20 rounded-full blur-xl animate-liquid-float" style="animation-delay: -2s;"></div>
      <div class="absolute top-1/2 left-1/4 w-16 h-16 bg-accent-solar/20 rounded-full blur-xl animate-liquid-float" style="animation-delay: -4s;"></div>
    </main>
  );
}

export default Home;