const WHATSAPP_URL =
  "https://wa.me/919137166399?text=" +
  encodeURIComponent("Namaste Deepamrit! Mujhe puja essentials ke baare me jaankari chahiye.");

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Deepamrit on WhatsApp"
      title="Chat on WhatsApp"
      className="whatsapp-fab group fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_16px_34px_-12px_rgba(37,211,102,0.75)] transition-transform duration-300 hover:scale-110 active:scale-95 sm:right-6 sm:bottom-6 sm:h-[60px] sm:w-[60px]"
    >
      <span aria-hidden="true" className="whatsapp-fab-ring absolute inset-0 rounded-full" />
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="relative h-7 w-7 sm:h-8 sm:w-8"
        fill="currentColor"
      >
        <path d="M16.04 4C9.46 4 4.12 9.34 4.12 15.92c0 2.1.55 4.15 1.6 5.96L4 28l6.3-1.65a11.9 11.9 0 0 0 5.74 1.46h.01c6.58 0 11.92-5.34 11.92-11.92C27.97 9.34 22.63 4 16.04 4Zm0 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.88 9.88 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9 5.46 0 9.9 4.44 9.9 9.91 0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>
      <span className="pointer-events-none absolute right-full mr-3 hidden rounded-full bg-espresso px-3.5 py-2 text-[12px] font-medium whitespace-nowrap text-cream opacity-0 shadow-card transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
