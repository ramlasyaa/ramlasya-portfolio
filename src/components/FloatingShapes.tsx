const FloatingShapes = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <div className="floating-shape w-96 h-96 bg-lavender/30 top-10 -left-20 animate-float" />
    <div className="floating-shape w-72 h-72 bg-pink/30 top-1/3 right-10 animate-float-slow" />
    <div className="floating-shape w-80 h-80 bg-rose/20 bottom-20 left-1/4 animate-float" style={{ animationDelay: '2s' }} />
    <div className="floating-shape w-64 h-64 bg-lavender/20 bottom-1/3 right-1/3 animate-float-slow" style={{ animationDelay: '4s' }} />
    <div className="floating-shape w-48 h-48 bg-pink/25 top-2/3 left-10 animate-float" style={{ animationDelay: '1s' }} />
  </div>
);

export default FloatingShapes;
