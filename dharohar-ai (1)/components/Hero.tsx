import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-amber-900 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-terracotta-900 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight">
          Restore the <span className="text-amber-500">Past</span>,<br />
          Visualize the <span className="text-terracotta-500 italic">Glory.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 font-normal">
          Use cutting-edge Generative AI to reconstruct ancient ruins and damaged cultural heritage in breathtaking detail within seconds.
        </p>
      </div>
    </section>
  );
};

export default Hero;