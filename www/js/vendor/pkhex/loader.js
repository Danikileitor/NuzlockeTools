/* Arranca el runtime .NET/WebAssembly de PKHeX (paquete npm "pkhex", GPL-3.0) y devuelve su API.
   El paquete publicado trae un manifiesto de formato antiguo (blazor.boot.json), por eso hay un dotnet.boot.js generado a mano. */
import {dotnet} from './dotnet.js';
import {createPKHeXApiWrapper} from './api-wrapper.js';
let ready = null;
export const loadPKHeX = () => ready || (ready = (async () => {
  const {getAssemblyExports} = await dotnet.withDiagnosticTracing(false).withEnvironmentVariable('DOTNET_SYSTEM_GLOBALIZATION_INVARIANT', '1').create();
  return createPKHeXApiWrapper(await getAssemblyExports('PKHeX.dll'));
})().catch(e => { ready = null; throw e; }));
