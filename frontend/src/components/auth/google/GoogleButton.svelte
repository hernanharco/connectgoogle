<script lang="ts">
    // 1. Importamos el "cerebro" que creamos antes
    import { openGooglePopup } from './popup-manager';

    // Definimos las "props" con Runes de Svelte 5
    // Estas funciones las pasará el componente que use este botón (ej: Login.astro)
    let { onLoginSuccess, onLoginError } = $props();

    async function handleGoogleClick() {
        try {
            console.log("Iniciando flujo de Google...");
            
            // 2. Ejecutamos la lógica del popup. 
            // 'userData' contendrá lo que el backend envíe mediante postMessage
            const userData = await openGooglePopup('/api/auth/google');
            
            // 3. Si todo sale bien, ejecutamos el callback de éxito
            if (onLoginSuccess) {
                onLoginSuccess(userData);
            }
            
            console.log("¡Login exitoso!", userData);
        } catch (error) {
            // 4. Si el usuario cierra la ventana o hay error, ejecutamos el callback de error
            console.error("Error en el login:", error);
            if (onLoginError) {
                onLoginError(error);
            }
        }
    }
</script>

<button 
    type="button" 
    onclick={handleGoogleClick}
    class="google-btn"
>
    <img src="/google-icon.svg" alt="Icono de Google" width="20" height="20" />
    <span>Continuar con Google</span>
</button>

<style>
    .google-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        background-color: white;
        color: #374151;
        border: 1px solid #d1d5db;
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        cursor: pointer;
        font-weight: 500;
        transition: background-color 0.2s;
        width: 100%;
    }

    .google-btn:hover {
        background-color: #f9fafb;
    }
</style>