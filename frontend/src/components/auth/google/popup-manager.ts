/**
 * popup-manager.ts
 * Responsabilidad: Manejar la apertura, centrado y comunicación con la ventana de OAuth.
 */

// Definimos los orígenes permitidos (puedes pasarlo por env en el futuro)
const ALLOWED_AUTH_ORIGINS = [
  "http://localhost:4321", // Desarrollo local
  "https://auth.tu-dominio.com" // Tu servidor central real
];

export const openGooglePopup = (url: string): Promise<any> => {
  const width = 500;
  const height = 600;
  const left = window.screen.width / 2 - width / 2;
  const top = window.screen.height / 2 - height / 2;

  const popup = window.open(
    url,
    "GoogleLogin",
    `width=${width},height=${height},top=${top},left=${left},scrollbars=yes,status=no`
  );

  return new Promise((resolve, reject) => {
    const handleMessage = (event: MessageEvent) => {
      // AJUSTE DE SEGURIDAD: 
      // Verificamos si el origen del mensaje está en nuestra lista de confianza
      if (!ALLOWED_AUTH_ORIGINS.includes(event.origin)) return;

      if (event.data.type === "AUTH_SUCCESS") {
        cleanUp();
        resolve(event.data.payload); 
      }

      if (event.data.type === "AUTH_ERROR") {
        cleanUp();
        reject(event.data.error);
      }
    };

    const cleanUp = () => {
      window.removeEventListener("message", handleMessage);
      if (popup && !popup.closed) popup.close();
    };

    window.addEventListener("message", handleMessage);

    const checkClosed = setInterval(() => {
      if (popup?.closed) {
        clearInterval(checkClosed);
        window.removeEventListener("message", handleMessage);
        // Usamos un objeto para mantener consistencia en los errores
        reject({ message: "El usuario canceló el inicio de sesión." });
      }
    }, 1000);
  });
};