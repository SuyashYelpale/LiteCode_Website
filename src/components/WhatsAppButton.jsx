import React from 'react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918127288127" // Formatted for official WhatsApp API redirection
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-3 rounded-full shadow-[0_4px_24px_rgba(37,211,102,0.4)] transition-all duration-300 transform hover:-translate-y-1 pointer-events-auto"
    >
      {/* Pristine high-resolution Vector SVG to bypass missing asset paths */}
      <svg 
        className="w-6 h-6 fill-current text-white" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.863-9.748.002-2.602-1.01-5.05-2.85-6.892-1.84-1.842-4.29-2.856-6.896-2.858-5.442 0-9.869 4.373-9.872 9.753-.001 1.761.474 3.479 1.376 4.982L1.848 22.31l4.799-1.256zm11.564-7.011c-.301-.15-1.78-.879-2.056-.979-.275-.1-.475-.15-.675.15-.199.299-.774.979-.949 1.179-.175.199-.349.224-.65.075-.301-.15-1.27-.467-2.42-1.493-.894-.797-1.497-1.782-1.673-2.081-.175-.3-.018-.462.132-.61.135-.133.301-.35.451-.524.149-.174.199-.299.299-.499.1-.2.05-.375-.025-.524-.075-.15-.675-1.624-.925-2.224-.244-.589-.493-.51-.675-.51-.175-.001-.375-.001-.575-.001-.2 0-.524.075-.798.375-.275.3-1.05 1.024-1.05 2.5 0 1.475 1.075 2.9 1.225 3.1.15.2 2.11 3.224 5.112 4.521.714.309 1.272.494 1.707.633.717.227 1.37.195 1.887.118.577-.087 1.78-.728 2.03-1.429.25-.7.25-1.3.175-1.429-.075-.13-.275-.205-.575-.355z" />
      </svg>
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out font-medium text-sm whitespace-nowrap tracking-wide">
        WhatsApp Support
      </span>
    </a>
  );
}