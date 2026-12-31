export const config = {
 "mainAssemblyName": "PKHeX.dll",
 "resources": {
  "jsModuleNative": [
   {
    "name": "dotnet.native.js"
   }
  ],
  "jsModuleRuntime": [
   {
    "name": "dotnet.runtime.js"
   }
  ],
  "wasmNative": [
   {
    "name": "dotnet.native.wasm"
   }
  ],
  "coreAssembly": [
   {
    "virtualPath": "System.Private.CoreLib.dll",
    "name": "System.Private.CoreLib.dll"
   },
   {
    "virtualPath": "System.Runtime.InteropServices.JavaScript.dll",
    "name": "System.Runtime.InteropServices.JavaScript.dll"
   }
  ],
  "assembly": [
   {
    "virtualPath": "PKHeX.Core.dll",
    "name": "PKHeX.Core.dll"
   },
   {
    "virtualPath": "PKHeX.dll",
    "name": "PKHeX.dll"
   },
   {
    "virtualPath": "System.Collections.Concurrent.dll",
    "name": "System.Collections.Concurrent.dll"
   },
   {
    "virtualPath": "System.Collections.dll",
    "name": "System.Collections.dll"
   },
   {
    "virtualPath": "System.ComponentModel.Annotations.dll",
    "name": "System.ComponentModel.Annotations.dll"
   },
   {
    "virtualPath": "System.ComponentModel.Primitives.dll",
    "name": "System.ComponentModel.Primitives.dll"
   },
   {
    "virtualPath": "System.ComponentModel.TypeConverter.dll",
    "name": "System.ComponentModel.TypeConverter.dll"
   },
   {
    "virtualPath": "System.Diagnostics.TraceSource.dll",
    "name": "System.Diagnostics.TraceSource.dll"
   },
   {
    "virtualPath": "System.IO.Compression.dll",
    "name": "System.IO.Compression.dll"
   },
   {
    "virtualPath": "System.IO.Pipelines.dll",
    "name": "System.IO.Pipelines.dll"
   },
   {
    "virtualPath": "System.Linq.dll",
    "name": "System.Linq.dll"
   },
   {
    "virtualPath": "System.Memory.dll",
    "name": "System.Memory.dll"
   },
   {
    "virtualPath": "System.ObjectModel.dll",
    "name": "System.ObjectModel.dll"
   },
   {
    "virtualPath": "System.Runtime.Numerics.dll",
    "name": "System.Runtime.Numerics.dll"
   },
   {
    "virtualPath": "System.Runtime.dll",
    "name": "System.Runtime.dll"
   },
   {
    "virtualPath": "System.Security.Cryptography.dll",
    "name": "System.Security.Cryptography.dll"
   },
   {
    "virtualPath": "System.Text.Encodings.Web.dll",
    "name": "System.Text.Encodings.Web.dll"
   },
   {
    "virtualPath": "System.Text.Json.dll",
    "name": "System.Text.Json.dll"
   },
   {
    "virtualPath": "System.Text.RegularExpressions.dll",
    "name": "System.Text.RegularExpressions.dll"
   },
   {
    "virtualPath": "System.Threading.Tasks.Parallel.dll",
    "name": "System.Threading.Tasks.Parallel.dll"
   },
   {
    "virtualPath": "System.Threading.dll",
    "name": "System.Threading.dll"
   }
  ]
 },
 "debugLevel": 0,
 "globalizationMode": "invariant",
 "environmentVariables": {
  "DOTNET_SYSTEM_GLOBALIZATION_INVARIANT": "1"
 },
 "startupMemoryCache": false
};
