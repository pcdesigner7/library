module.exports = {
    productionSourceMap: false,
    //publicPath: '',
      css: {
        loaderOptions: {
          sass: {
              additionalData: `           
                  @import "~@/assets/css/breakpointsVars.scss";      
                  @import "~@/assets/css/colors.scss";    
                  @import "~@/assets/css/varsMixins.scss";      
                `
          }
        }
      },
  
      pages: {  
        index: {
          entry: "./src/main.js",
          template: "public/index.html",
          filename: "index.html",
          chunks: ["chunk-vendors", "chunk-common", "index"]
        },
        sample1: {
          entry: "./src/main.js",
          template: "public/sample1.html",
          filename: "sample1.html",
          chunks: ["chunk-vendors", "chunk-common", "index"]
        }
      }
        
    };