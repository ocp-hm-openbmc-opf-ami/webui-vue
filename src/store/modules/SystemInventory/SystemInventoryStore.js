import api from '@/store/api';
import store from '@/store';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';

// Returns the Redfish value as-is (including 0/false); 'NA' only when missing.
const na = (value) => VuelidateMixin.methods.getValidValue(value);
// Arrays are shown comma-separated; 'NA' when missing or empty.
const naList = (value) =>
  Array.isArray(value) ? (value.length ? value.join(', ') : 'NA') : na(value);

const sensorReadings = (data) => ({
  readingUnits: na(data.ReadingUnits),
  reading: na(data.Reading),
  readingRangeMin: na(data.ReadingRangeMin),
  readingRangeMax: na(data.ReadingRangeMax),
  readingType: na(data.ReadingType),
  upperThresholdFatal: na(data.Thresholds?.UpperFatal?.Reading),
  upperThresholdCritical: na(data.Thresholds?.UpperCritical?.Reading),
  lowerThresholdCritical: na(data.Thresholds?.LowerCritical?.Reading),
  lowerThresholdFatal: na(data.Thresholds?.LowerFatal?.Reading),
});

const SystemInventoryStore = {
  namespaced: true,
  state: {
    systems: [],
    processors: [],
    memoryController: [],
    baseBoard: [],
    basebordInfoNetworkinterfaces: [],
    basebordInfoNetworkInterfacesIpv6: [],
    pcieDevice: [],
    pcieFunction: [],
    fans: [],
    power: [],
    temperature: [],
    voltage: [],
    fpga: [],
    memoryAssembly: [],
    memoryMetrics: [],
    baseBoardId: '',
    storageInfo: [],
    storageControllersInfo: [],
    storageDrivesInfo: [],
    storageVolumesInfo: [],
    simpleStorageInfo: [],
  },
  getters: {
    systems: (state) => state.systems,
    processors: (state) => state.processors,
    memoryController: (state) => state.memoryController,
    baseBoard: (state) => state.baseBoard,
    basebordInfoNetworkinterfaces: (state) =>
      state.basebordInfoNetworkinterfaces,
    basebordInfoNetworkInterfacesIpv6: (state) =>
      state.basebordInfoNetworkInterfacesIpv6,
    pcieDevice: (state) => state.pcieDevice,
    pcieFunction: (state) => state.pcieFunction,
    fans: (state) => state.fans,
    power: (state) => state.power,
    temperature: (state) => state.temperature,
    voltage: (state) => state.voltage,
    fpga: (state) => state.fpga,
    memoryAssembly: (state) => state.memoryAssembly,
    memoryMetrics: (state) => state.memoryMetrics,
    baseBoardId: (state) => state.baseBoardId,
    storageInfo: (state) => state.storageInfo,
    storageControllersInfo: (state) => state.storageControllersInfo,
    storageDrivesInfo: (state) => state.storageDrivesInfo,
    storageVolumesInfo: (state) => state.storageVolumesInfo,
    simpleStorageInfo: (state) => state.simpleStorageInfo,
  },
  mutations: {
    setSystems: (state, systems) => (state.systems = systems),
    setProcessors: (state, processors) => (state.processors = processors),
    setMemoryController: (state, memoryController) =>
      (state.memoryController = memoryController),
    setBaseboard: (state, baseBoard) => (state.baseBoard = baseBoard),
    setBasebordInfoNetworkinterfaces: (state, basebordInfoNetworkinterfaces) =>
      (state.basebordInfoNetworkinterfaces = basebordInfoNetworkinterfaces),
    setBasebordInfoNetworkInterfacesIpv6: (
      state,
      basebordInfoNetworkInterfacesIpv6,
    ) =>
      (state.basebordInfoNetworkInterfacesIpv6 =
        basebordInfoNetworkInterfacesIpv6),
    setPcieDevice: (state, pcieDevice) => (state.pcieDevice = pcieDevice),
    setPcieFunction: (state, pcieFunction) =>
      (state.pcieFunction = pcieFunction),
    setFans: (state, fans) => (state.fans = fans),
    setPower: (state, power) => (state.power = power),
    setTemperature: (state, temperature) => (state.temperature = temperature),
    setvoltage: (state, voltage) => (state.voltage = voltage),
    setFpga: (state, fpga) => (state.fpga = fpga),
    setMemoryAssembly: (state, memoryAssembly) =>
      (state.memoryAssembly = memoryAssembly),
    setMemoryMetrics: (state, memoryMetrics) =>
      (state.memoryMetrics = memoryMetrics),
    setBaseBoardId: (state, baseBoardId) => (state.baseBoardId = baseBoardId),
    setStorageInfo: (state, storageInfo) => (state.storageInfo = storageInfo),
    setStorageControllersInfo: (state, storageControllersInfo) =>
      (state.storageControllersInfo = storageControllersInfo),
    setStorageDrivesInfo: (state, storageDrivesInfo) =>
      (state.storageDrivesInfo = storageDrivesInfo),
    setStorageVolumesInfo: (state, storageVolumesInfo) =>
      (state.storageVolumesInfo = storageVolumesInfo),
    setSimpleStorageInfo: (state, simpleStorageInfo) =>
      (state.simpleStorageInfo = simpleStorageInfo),
  },
  actions: {
    async getSystemsInfo({ commit }) {
      const systemInfo = [];
      return await api
        .get('/redfish/v1/Systems/system')
        .then((response) => {
          const systemData = response;
          systemData.name = na(response.data?.Name);
          systemData.description = na(response.data?.Description);
          systemData.locationIndicatorActive = na(
            response.data?.LocationIndicatorActive,
          );
          systemData.manufacturer = na(response.data?.Manufacturer);
          systemData.powerState = na(response.data?.PowerState);
          systemData.serialNumber = na(response.data?.SerialNumber);
          systemData.partNumber = na(response.data?.PartNumber);
          systemData.systemType = na(response.data?.SystemType);
          systemData.assetTag = na(response.data?.AssetTag);
          systemData.biosVersion = na(response.data?.BiosVersion);
          systemData.state = na(response.data?.Status?.State);
          systemData.health = na(response.data?.Status?.Health);
          systemInfo.push(systemData);
          commit('setSystems', systemInfo);
        })
        .catch((error) => console.log(error));
    },
    async getProcessorsInfo({ commit }) {
      const fpgaInfo = [];
      return await api
        .get('/redfish/v1/Systems/system/Processors')
        .then(({ data: { Members = [] } = {} }) =>
          Members.map((member) => api.get(member['@odata.id'])),
        )
        .then((promises) => api.all(promises))
        .then((response) => {
          const proccessorInfo = response.map(({ data }) => {
            if (data?.FPGA) {
              const fpgaData = {
                id: na(data.Id),
                name: na(data.Name),
                firmwareId: na(data.FPGA.FirmwareId),
                firmwareManufacturer: na(data.FPGA.FirmwareManufacturer),
                fpgaType: na(data.FPGA.FpgaType),
                interfaceType: na(data.FPGA.HostInterface?.InterfaceType),
                fpgaModel: na(data.FPGA.Model),
                pcieVirtualFunctions: na(data.FPGA.PCIeVirtualFunctions),
                programmableFromHost: na(data.FPGA.ProgrammableFromHost),
              };
              fpgaInfo.push(fpgaData);
              commit('setFpga', fpgaInfo);
            }
            return {
              id: na(data.Id),
              name: na(data.Name),
              manufacturer: na(data.Manufacturer),
              maxSpeedMHz: na(data.MaxSpeedMHz),
              model: na(data.Model),
              processorArchitecture: na(data.ProcessorArchitecture),
              processorType: na(data.ProcessorType),
              socket: na(data.Socket),
              totalCores: na(data.TotalCores),
              state: na(data.Status?.State),
              health: na(data.Status?.Health),
              totalEnabledCores: na(data.TotalEnabledCores),
              OperatingSpeedMHz: na(data.OperatingSpeedMHz),
              instructionSet: naList(data.InstructionSet),
              version: na(data.Version),
              assetTag: na(data.AssetTag),
              totalThreads: na(data.TotalThreads),
              partNumber: na(data.PartNumber),
              serialNumber: na(data.SerialNumber),
            };
          });
          commit('setProcessors', proccessorInfo);
        })
        .catch((error) => console.log(error));
    },
    async getMemoryControllersInfo({ commit }) {
      const assembliesInfo = [];
      const metricsInfo = [];
      return await api
        .get('/redfish/v1/Systems/system/Memory')
        .then(({ data: { Members = [] } = {} }) =>
          Members.map((member) => api.get(member['@odata.id'])),
        )
        .then((promises) => api.all(promises))
        .then(async (response) => {
          const memoryControllerInfo = await Promise.all(
            response.map(async ({ data }) => {
              if (data?.Assembly != undefined) {
                await api.get(data?.Assembly['@odata.id']).then((responses) => {
                  responses.data?.Assemblies?.forEach((assemblies) => {
                    const assembliesData = {
                      id: na(assemblies?.MemberId),
                      name: na(assemblies?.Name),
                      binaryDataURI: na(assemblies?.BinaryDataURI),
                      description: na(assemblies?.Description),
                      engineeringChangeLevel: na(
                        assemblies?.EngineeringChangeLevel,
                      ),
                      model: na(assemblies?.Model),
                      partNumber: na(assemblies?.PartNumber),
                      physicalContext: na(assemblies?.PhysicalContext),
                      producer: na(assemblies?.Producer),
                      productionDate: na(assemblies?.ProductionDate),
                      sku: na(assemblies?.SKU),
                      serialNumber: na(assemblies?.SerialNumber),
                      sparePartNumber: na(assemblies?.SparePartNumber),
                      state: na(assemblies?.Status?.State),
                      vendor: na(assemblies?.Vendor),
                      version: na(assemblies?.Version),
                      health: na(assemblies?.Status?.Health),
                    };
                    assembliesInfo.push(assembliesData);
                  });
                });
              }
              if (data?.Metrics != undefined) {
                await api
                  .get(data?.Metrics['@odata.id'])
                  .then((metricsresponse) => {
                    const metricsData = metricsresponse?.data;
                    const MetricsData = {
                      id: na(metricsData?.Id),
                      name: na(metricsData?.Name),
                      bandwidthPercent: na(metricsData?.BandwidthPercent),
                      blockSizeBytes: na(metricsData?.BlockSizeBytes),
                      blocksWritten: na(
                        metricsData?.CurrentPeriod?.BlocksWritten,
                      ),
                      blocksRead: na(metricsData?.CurrentPeriod?.BlocksRead),
                      addressParityError: na(
                        metricsData?.HealthData?.AlarmTrips?.AddressParityError,
                      ),
                      correctableECCError: na(
                        metricsData?.HealthData?.AlarmTrips
                          ?.CorrectableECCError,
                      ),
                      spareBlock: na(
                        metricsData?.HealthData?.AlarmTrips?.SpareBlock,
                      ),
                      temperature: na(
                        metricsData?.HealthData?.AlarmTrips?.Temperature,
                      ),
                      dataLossDetected: na(
                        metricsData?.HealthData?.DataLossDetected,
                      ),
                      lastShutdownSuccess: na(
                        metricsData?.HealthData?.LastShutdownSuccess,
                      ),
                      performanceDegraded: na(
                        metricsData?.HealthData?.PerformanceDegraded,
                      ),
                      predictedMediaLifeLeftPercent: na(
                        metricsData?.HealthData?.PredictedMediaLifeLeftPercent,
                      ),
                      remainingSpareBlockPercentage: na(
                        metricsData?.HealthData?.RemainingSpareBlockPercentage,
                      ),
                      operatingSpeedMHz: na(metricsData?.OperatingSpeedMHz),
                    };
                    metricsInfo.push(MetricsData);
                  });
              }
              return {
                id: na(data.Id),
                name: na(data.Name),
                capacityMiB: na(data.CapacityMiB),
                manufacturer: na(data.Manufacturer),
                serialNumuber: na(data.SerialNumber),
                partNumuber: na(data.PartNumber),
                state: na(data.Status?.State),
                operatingSpeedMhz: na(data.OperatingSpeedMhz),
                memoryType: na(data.MemoryType),
                allowedSpeedsMHz: naList(data.AllowedSpeedsMHz),
                serviceLabel: na(data.Location?.PartLocation?.ServiceLabel),
                baseModuleType: na(data.BaseModuleType),
                busWidthBits: na(data.BusWidthBits),
                dataWidthBits: na(data.DataWidthBits),
                sparePartNumber: na(data.SparePartNumber),
                health: na(data.Status?.Health),
              };
            }),
          );

          commit('setMemoryController', memoryControllerInfo);
          commit('setMemoryAssembly', assembliesInfo);
          commit('setMemoryMetrics', metricsInfo);
        })
        .catch((error) => console.log(error));
    },
    async getBaseBoardInfo({ commit, state }) {
      const baseBoardInfo = [];
      return await api
        .get(`/redfish/v1/Chassis/${state.baseBoardId}`)
        .then((response) => {
          const baseBoard = response;
          baseBoard.name = na(response.data?.Name);
          baseBoard.locationIndicatorActive = na(
            response.data?.LocationIndicatorActive,
          );
          baseBoard.manufacturer = na(response.data?.Manufacturer);
          baseBoard.powerState = na(response.data?.PowerState);
          baseBoard.serialNumber = na(response.data?.SerialNumber);
          baseBoard.partNumber = na(response.data?.PartNumber);
          baseBoard.model = na(response.data?.Model);
          baseBoard.assetTag = na(response.data?.AssetTag);
          baseBoard.state = na(response.data?.Status?.State);
          baseBoard.health = na(response.data?.Status?.Health);
          baseBoardInfo.push(baseBoard);
          commit('setBaseboard', baseBoardInfo);
        })
        .catch((error) => console.log(error));
    },
    async getBasebordInfoNetworkinterfaces({ commit }) {
      const networkInterfacesInfo = [];
      return await api
        .get(
          `/redfish/v1/Managers/${store.getters['global/managerInstance']}/EthernetInterfaces`,
        )
        .then((response) =>
          response.data.Members.map(
            (ethernetInterface) => ethernetInterface['@odata.id'],
          ),
        )
        .then((ethernetInterfaceIds) =>
          api.all(
            ethernetInterfaceIds.map((ethernetInterface) =>
              api.get(ethernetInterface),
            ),
          ),
        )
        .then((ethernetInterfaces) => {
          ethernetInterfaces.forEach(({ data }) => {
            const ipv4Addresses = data.IPv4Addresses?.length
              ? data.IPv4Addresses
              : [{}];
            ipv4Addresses.forEach((ipv4) => {
              networkInterfacesInfo.push({
                id: na(data.Id),
                mACAddress: na(data.MACAddress),
                interfaceEnabled: na(data.InterfaceEnabled),
                iPv4Addresses: na(ipv4.Address),
                hostName: na(data.HostName),
                state: na(data.Status?.State),
                address: na(ipv4.Address),
              });
            });
          });
          commit('setBasebordInfoNetworkinterfaces', networkInterfacesInfo);
        })
        .catch((error) => console.log(error));
    },
    async getBasebordInfoNetworkInterfacesIpv6({ commit }) {
      const ipv6AddressInfo = [];
      return await api
        .get(
          `/redfish/v1/Managers/${store.getters['global/managerInstance']}/EthernetInterfaces`,
        )
        .then((response) =>
          response.data.Members.map(
            (ethernetInterface) => ethernetInterface['@odata.id'],
          ),
        )
        .then((ethernetInterfaceIds) =>
          api.all(
            ethernetInterfaceIds.map((ethernetInterface) =>
              api.get(ethernetInterface),
            ),
          ),
        )
        .then((ethernetInterfaces) => {
          ethernetInterfaces.forEach(({ data }) => {
            const ipv6Addresses = data.IPv6Addresses?.length
              ? data.IPv6Addresses
              : [{}];
            ipv6Addresses.forEach((ipv6) => {
              ipv6AddressInfo.push({
                id: na(data.Id),
                address: na(ipv6.Address),
                prefixLength: na(ipv6.PrefixLength),
                scope: na(ipv6.AddressOrigin),
              });
            });
          });
          commit('setBasebordInfoNetworkInterfacesIpv6', ipv6AddressInfo);
        })
        .catch((error) => console.log(error));
    },
    async getPcieDeviceInfo({ commit }) {
      return await api
        .get('/redfish/v1/Systems/system/PCIeDevices')
        .then(({ data: { Members = [] } = {} }) =>
          Members.map((member) => api.get(member['@odata.id'])),
        )
        .then((promises) => api.all(promises))
        .then((response) => {
          const pcieDeviceInfo = response.map(({ data }) => {
            return {
              id: na(data.Id),
              name: na(data.Name),
              manufacturer: na(data.Manufacturer),
              state: na(data.Status?.State),
              assetTag: na(data.AssetTag),
            };
          });
          commit('setPcieDevice', pcieDeviceInfo);
        })
        .catch((error) => console.log(error));
    },
    async getPcieFunctionInfo({ commit }) {
      return await api
        .get('/redfish/v1/Systems/system/PCIeDevices')
        .then(({ data: { Members = [] } = {} }) =>
          Members.map((member) => api.get(member['@odata.id'])),
        )
        .then((promises) => api.all(promises))
        .then((response) =>
          response
            .filter(({ data }) => data?.PCIeFunctions?.['@odata.id'])
            .map(({ data }) => api.get(data.PCIeFunctions['@odata.id'])),
        )
        .then((promises) => api.all(promises))
        .then((response) => {
          const PciePromises = response.flatMap(
            ({ data: { Members = [] } = {} }) =>
              Members.map(async (member) => {
                const pcieFunction = await api.get(member['@odata.id']);
                const PcieResponse = {
                  name: na(pcieFunction.data?.Name),
                  deviceId: na(pcieFunction.data?.DeviceId),
                  vendorId: na(pcieFunction.data?.VendorId),
                  id: na(pcieFunction.data?.Id),
                  deviceClass: na(pcieFunction.data?.DeviceClass),
                  classCode: na(pcieFunction.data?.ClassCode),
                  functionId: na(pcieFunction.data?.FunctionId),
                  functionType: na(pcieFunction.data?.FunctionType),
                  revisionId: na(pcieFunction.data?.RevisionId),
                  subSystemVendorId: na(pcieFunction.data?.SubsystemVendorId),
                };
                return PcieResponse;
              }),
          );
          return Promise.all(PciePromises).then((pcieFunctionInfo) => {
            commit('setPcieFunction', pcieFunctionInfo);
          });
        })
        .catch((error) => console.log(error));
    },
    async getFansInfo({ commit, state }) {
      return await api
        .get(`/redfish/v1/Chassis/${state.baseBoardId}/ThermalSubsystem`)
        .then((response) => {
          return api.get(`${response.data.Fans['@odata.id']}`);
        })
        .then(({ data: { Members } }) => {
          const promises = Members.map((member) =>
            api.get(member['@odata.id']),
          );
          return api.all(promises);
        })
        .then((response) => {
          const data = response.map(({ data }) => data);
          const promises = data.map((member) =>
            api.get(member.SpeedPercent.DataSourceUri),
          );
          return api.all(promises);
        })
        .then((responses) => {
          const thermalFanInfo = responses.map(({ data }) => {
            return {
              name: na(data.Name),
              state: na(data.Status?.State),
              health: na(data.Status?.Health),
              readingRPM: na(data.Reading),
              minReadingRange: na(data.ReadingRangeMin),
              maxReadingRange: na(data.ReadingRangeMax),
            };
          });
          commit('setFans', thermalFanInfo);
        })
        .catch((error) => console.log(error));
    },
    async getPowerInfo({ commit, state }) {
      return await api
        .get(`/redfish/v1/Chassis/${state.baseBoardId}/PowerSubsystem`)
        .then((response) => {
          return api.get(response.data.PowerSupplies['@odata.id']);
        })
        .then(({ data: { Members } }) => {
          const promises = Members.map((member) =>
            api.get(member['@odata.id']),
          );
          return api.all(promises);
        })
        .then((responses) => {
          const powerInfo = responses.map(({ data }) => {
            return {
              name: na(data.Name),
              manufacturer: na(data.Manufacturer),
              model: na(data.Model),
              plugType: na(data.PlugType),
              powerCapacityWatts: na(data.PowerCapacityWatts),
              PowerSupplyType: na(data.PowerSupplyType),
              SerialNumber: na(data.SerialNumber),
              state: na(data.Status?.State),
              partNumber: na(data.PartNumber),
              sparePartNumber: na(data.SparePartNumber),
              efficiencyPercent: na(
                data.EfficiencyRatings?.[0]?.EfficiencyPercent,
              ),
              firmwareVersion: na(data.FirmwareVersion),
              health: na(data.Status?.Health),
            };
          });
          commit('setPower', powerInfo);
        })
        .catch((error) => console.log(error));
    },
    async getTemperatureInfo({ commit, state }) {
      return await api
        .get(`/redfish/v1/Chassis/${state.baseBoardId}/Sensors`)
        .then(({ data: { Members = [] } = {} }) => {
          const promises = Members.filter((member) =>
            member['@odata.id'].includes('temperature'),
          ).map((member) => api.get(member['@odata.id']));
          return Promise.allSettled(promises).then((results) =>
            results
              .filter((result) => result.status === 'fulfilled')
              .map((result) => result.value),
          );
        })
        .then((response) => {
          const temperatureInfo = response.map(({ data }) => {
            return {
              name: na(data.Name),
              physicalContext: na(data.PhysicalContext),
              ...sensorReadings(data),
              state: na(data.Status?.State),
            };
          });
          commit('setTemperature', temperatureInfo);
        })
        .catch((error) => console.log(error));
    },
    async getVoltageInfo({ commit, state }) {
      return await api
        .get(`/redfish/v1/Chassis/${state.baseBoardId}/Sensors`)
        .then(({ data: { Members = [] } = {} }) => {
          const promises = Members.filter((member) =>
            member['@odata.id'].includes('voltage'),
          ).map((member) => api.get(member['@odata.id']));
          return api.all(promises);
        })
        .then((response) => {
          const voltageInfo = response.map(({ data }) => {
            return {
              name: na(data.Name),
              ...sensorReadings(data),
              state: na(data.Status?.State),
            };
          });
          commit('setvoltage', voltageInfo);
        })
        .catch((error) => console.log(error));
    },
    async ChassisCollection({ commit }) {
      var chassisInstance = '';
      /*AMD - VUE_APP_ONETREE_MULTI_HOST_SUPPORT_ENABLED
        Galaxy - VUE_APP_ONETREE_GPGPU_ENABLED
        else - Baseboard*/
      chassisInstance =
        process.env.VUE_APP_ONETREE_MULTI_HOST_SUPPORT_ENABLED == 'true'
          ? 'HPM'
          : process.env.VUE_APP_ONETREE_GPGPU_ENABLED == 'true'
            ? 'BMC_0'
            : 'Baseboard';
      return await api
        .get('/redfish/v1/Chassis')
        .then(({ data: { Members = [] } = {} }) => {
          Members.filter((member) =>
            member['@odata.id'].includes(chassisInstance),
          ).map((member) => {
            const url = member['@odata.id'].split('/');
            const lastValue = url[url.length - 1];
            commit('setBaseBoardId', lastValue);
          });
        })
        .catch((error) => {
          console.log(error);
          commit('setBaseBoardId', '');
        });
    },
    async getStorageInfo({ commit }) {
      const storageInfo = [];
      const storageControllersInfo = [];
      const storageDrivesInfo = [];
      const storageVolumesInfo = [];
      return await api
        .get('/redfish/v1/Systems/system/Storage')
        .then(({ data: { Members = [] } = {} }) =>
          Members.filter((member) =>
            member['@odata.id'].includes('/StorageUnit_'),
          ).map((member) => api.get(member['@odata.id'])),
        )
        .then((promises) => api.all(promises))
        .then(async (response) => {
          await Promise.all(
            response.map(async ({ data }) => {
              const storageInfoData = {
                id: na(data?.Id),
                name: na(data?.Name),
                description: na(data?.Description),
                state: na(data?.Status?.State),
                health: na(data?.Status?.Health),
              };
              storageInfo.push(storageInfoData);
              if (data?.Controllers != undefined) {
                await api
                  .get(data?.Controllers['@odata.id'])
                  .then(({ data: { Members = [] } = {} }) =>
                    Members.map((member) => api.get(member['@odata.id'])),
                  )
                  .then((promises) => api.all(promises))
                  .then(async (response) => {
                    await Promise.all(
                      response.map(async ({ data }) => {
                        const controller = data;
                        const storageControllersInfoData = {
                          id: na(controller?.Id),
                          name: na(controller?.Name),
                          assetTag: na(controller?.AssetTag),
                          model: na(controller?.Model),
                          serialNumber: na(controller?.SerialNumber),
                          firmwareVersion: na(controller?.FirmwareVersion),
                          speedGbps: na(controller?.SpeedGbps),
                          supportedControllerProtocols: naList(
                            controller?.SupportedControllerProtocols,
                          ),
                          supportedDeviceProtocols: naList(
                            controller?.SupportedDeviceProtocols,
                          ),
                          state: na(controller?.Status?.State),
                          health: na(controller?.Status?.Health),
                        };
                        storageControllersInfo.push(storageControllersInfoData);
                      }),
                    );
                  });
              }
              if (data?.Volumes != undefined) {
                await api
                  .get(data?.Volumes['@odata.id'])
                  .then(({ data: { Members = [] } = {} }) =>
                    Members.map((member) => api.get(member['@odata.id'])),
                  )
                  .then((promises) => api.all(promises))
                  .then(async (response) => {
                    await Promise.all(
                      response.map(async ({ data }) => {
                        const volume = data;
                        const storageVolumesInfoData = {
                          id: na(volume?.Id),
                          name: na(volume?.Name),
                          blockSizeBytes: na(volume?.BlockSizeBytes),
                          capacityBytes: na(volume?.CapacityBytes),
                          state: na(volume?.Status?.State),
                          health: na(volume?.Status?.Health),
                        };
                        storageVolumesInfo.push(storageVolumesInfoData);
                      }),
                    );
                  });
              }
              if (data?.Drives?.length > 0) {
                await Promise.all(
                  data.Drives.map((drives) =>
                    api.get(drives['@odata.id']).then((responses) => {
                      const drivesData = responses.data || {};
                      const storageDrivesInfoData = {
                        id: na(drivesData?.Id),
                        name: na(drivesData?.Name),
                        manufacturer: na(drivesData?.Manufacturer),
                        model: na(drivesData?.Model),
                        mediaType: na(drivesData?.MediaType),
                        serialNumber: na(drivesData?.SerialNumber),
                        protocol: na(drivesData?.Protocol),
                        blockSizeBytes: na(drivesData?.BlockSizeBytes),
                        capacityBytes: na(drivesData?.CapacityBytes),
                        encryptionAbility: na(drivesData?.EncryptionAbility),
                        revision: na(drivesData?.Revision),
                        readyToRemove: na(drivesData?.ReadyToRemove),
                        state: na(drivesData?.Status?.State),
                        health: na(drivesData?.Status?.Health),
                      };
                      storageDrivesInfo.push(storageDrivesInfoData);
                    }),
                  ),
                );
              }
            }),
          );
          commit('setStorageInfo', storageInfo);
          commit('setStorageControllersInfo', storageControllersInfo);
          commit('setStorageDrivesInfo', storageDrivesInfo);
          commit('setStorageVolumesInfo', storageVolumesInfo);
        })
        .catch((error) => console.log(error));
    },
    async getSimpleStorageInfo({ commit }) {
      const simpleStorageInfo = [];
      return await api
        .get('/redfish/v1/Systems/system/SimpleStorage')
        .then(({ data: { Members = [] } = {} }) =>
          Members.filter((member) =>
            member['@odata.id'].split('/').pop().match(/^\d+$/),
          ).map((member) => api.get(member['@odata.id'])),
        )
        .then((promises) => api.all(promises))
        .then(async (response) => {
          await Promise.all(
            response.map(async ({ data }) => {
              const simpleStorage = data;
              const simpleStorageInfoData = {
                id: na(simpleStorage?.Id),
                name: na(simpleStorage?.Name),
                uefiDevicePath: na(simpleStorage?.UefiDevicePath),
                state: na(simpleStorage?.Status?.State),
                health: na(simpleStorage?.Status?.Health),
              };
              simpleStorageInfo.push(simpleStorageInfoData);
            }),
          );
          commit('setSimpleStorageInfo', simpleStorageInfo);
        })
        .catch((error) => console.log(error));
    },
  },
};
export default SystemInventoryStore;
