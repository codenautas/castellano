"use strict";

var castellano = {};

function setClientToSpanish(modules){
    var knownModules=['DialogPromise', 'TypedControls', 'myOwn', 'TypeStore'];
    (modules||knownModules).forEach(function(moduleNameOrModule){
        var module = typeof moduleNameOrModule === "string"?window[moduleNameOrModule]:moduleNameOrModule;
        if(module){
            var internationalizableAttrs = ['messages', 'locale'];
            internationalizableAttrs.forEach(function(attrName){
                if(module[attrName] && module.i18n && module.i18n[attrName]){ // eslint-disable-line @typescript-eslint/prefer-optional-chain -- ES3 compatible
                    var es = module.i18n[attrName].es;
                    if(es){
                        if(!module.i18n[attrName].en){
                            module.i18n[attrName].en = module[attrName];
                        }
                        module[attrName] = es;
                    }
                }
            });
        }
    });
}

setClientToSpanish();
