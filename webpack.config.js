const { shareAll, share, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');
const { merge } = require('webpack-merge');

module.exports = merge(
  withModuleFederationPlugin({

    name: 'ng-mfe-issue',

    exposes: {
      './Component': './src/app/app.ts',
    },

    shared: {
      ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    },

    // shared: share({
    //   "@angular/core": { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    //   "@angular/common": { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    //   "@angular/router": { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    //   "@angular/compiler": { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    //   "@angular/forms": { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    //   "@angular/platform-browser": { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    //   "rxjs": { requiredVersion: 'auto' },
    // })

  }),
  {
    experiments: {
      outputModule: true
    },
    output: {
      module: true,
      scriptType: "module"
    },
    optimization: {
      concatenateModules: false,
      runtimeChunk: false
    }
  }
);
