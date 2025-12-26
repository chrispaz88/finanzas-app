const FloatingActionButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-20 right-4 md:right-auto md:left-1/2 md:translate-x-[calc(384px-3rem)] w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-40 active:scale-95"
      aria-label="Agregar transacción"
    >
      <span className="text-3xl font-light leading-none">+</span>
    </button>
  );
};

export default FloatingActionButton;
