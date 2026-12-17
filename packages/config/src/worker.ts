import type { WorkerConfig } from '@flarewatch/shared';

export const workerConfig: WorkerConfig = {
  /**
   * Safe-default demo monitors, so a fresh fork/template deploy shows a
   * working status page without any secrets. Replace with your own services
   * before relying on FlareWatch for real monitoring.
   */
  monitors: [
    // HTTP Monitors
    {
      id: 'amd_dedi',
      name: 'AMD Dedi',
      method: 'GET',
      target: 'https://amd.nhsoftwares.com:4085',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },
    {
      id: 'bdix_node1',
      name: 'BDIX Dedi Node1',
      method: 'GET',
      target: 'https://bdixdedinode1.hosttoweb.com:4083',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },
    {
      id: 'bdix_node2',
      name: 'BDIX Dedi Node2',
      method: 'GET',
      target: 'https://bdixdedinode2.hosttoweb.com:4083',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },
    {
      id: 'bdix_node3',
      name: 'BDIX Dedi Node3',
      method: 'GET',
      target: 'https://bdixdedinode3.hosttoweb.com:4083',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },
    {
      id: 'bdhosting5',
      name: 'bdhosting5.hosttoweb.com:2083',
      method: 'GET',
      target: 'https://bdhosting5.hosttoweb.com:2083',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },
    {
      id: 's4_naz24h',
      name: 'S4 Naz24h',
      method: 'GET',
      target: 'https://s4.naz24h.com:2087',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },
    {
      id: 's5_naz24h',
      name: 'S5 Naz24h',
      method: 'GET',
      target: 'https://s5.naz24h.com:2087',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },

    // PING Monitors
    {
      id: 'ping_amd_dedi',
      name: 'PING AMD Dedi',
      method: 'TCP_PING',
      target: '144.79.132.140:4082',
      timeout: 10000,
      link: false,
    },
    {
      id: 'ping_grhost',
      name: 'PING grhost.pragmachain.com',
      method: 'TCP_PING',
      target: 'grhost.pragmachain.com:443',
      timeout: 10000,
      link: false,
    },
    {
      id: 'ping_rs_online',
      name: 'PING RS Online 138.252.125.4',
      method: 'TCP_PING',
      target: '138.252.125.4:443',
      timeout: 10000,
      link: false,
    },

    {
      id: 'amorous_com_bd',
      name: 'amorous.com.bd',
      method: 'GET',
      target: 'https://amorous.com.bd',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },
    {
      id: 'computer_village',
      name: 'computervillage.com.bd',
      method: 'GET',
      target: 'https://www.computervillage.com.bd',
      expectedCodes: [200, 403],
      timeout: 10000,
      link: false,
    },
    {
      id: 'dcsbd',
      name: 'dcsbd.com',
      method: 'GET',
      target: 'https://www.dcsbd.com',
      expectedCodes: [200, 503],
      timeout: 10000,
      link: false,
    },
    {
      id: 'nazmul_hasan_tayib',
      name: 'nazmulhasantayib.com',
      method: 'GET',
      target: 'https://nazmulhasantayib.com',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },
    {
      id: 'nht_bd',
      name: 'nht.bd',
      method: 'GET',
      target: 'https://www.nht.bd',
      expectedCodes: [200],
      timeout: 10000,
      link: false,
    },
  ],
};
