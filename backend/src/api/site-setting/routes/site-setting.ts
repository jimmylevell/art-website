/**
 * site-setting router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::site-setting.site-setting', {
    only: ['find'],
    config: {
        find: {
            auth: false,
            policies: [],
            middlewares: [],
        },
    },
});
