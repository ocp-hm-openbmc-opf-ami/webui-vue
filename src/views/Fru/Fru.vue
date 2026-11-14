<template>
  <b-container
    fluid="xl"
    class="fru-container"
    data-test-id="fru-container-page"
  >
    <!-- Header Card with FRU Overview -->
    <div class="cert-header card" data-test-id="fru-header-page">
      <div class="header-content">
        <div>
          <h1 data-test-id="fru-title-page">{{ $t('appPageTitle.fru') }}</h1>
          <p class="page-subtitle" data-test-id="fru-text-subtitle">
            {{
              $t('pageFru.subtitle') ||
              'View Field Replaceable Unit (FRU) device information and specifications'
            }}
          </p>
        </div>
      </div>
    </div>

    <!-- Device Selection Section -->
    <!-- Moved to table card below -->

    <!-- FRU Information Table Card -->
    <div class="cert-table card col-12" data-test-id="fru-card-fruInformation">
      <div class="table-header" data-test-id="fru-header-fruInformation">
        <div class="header-left-content">
          <icon-info-square class="mr-2" />
          <h2 class="table-title" data-test-id="fru-title-fruInformation">
            FRU Information
          </h2>
        </div>
        <div class="fru-device-selector">
          <label
            for="fruChassisCollection"
            class="device-selector-label pb-2"
            data-test-id="fru-label-fruDevices"
          >
            {{ $t('fru.fruDevices') }}
          </label>
          <b-form-select
            id="fruChassisCollection"
            v-model="selectfruDevice"
            :options="fruDeviceOptions"
            data-test-id="fruChassisCollection-option"
            class="custom-select device-selector-select"
            @change="fruDeviceChange"
          >
            <template #first>
              <b-form-select-option :value="null" disabled>
                {{ $t('global.form.selectAnOption') }}
              </b-form-select-option>
            </template>
          </b-form-select>
        </div>
      </div>
      <b-table
        id="table-fruCollection"
        responsive="md"
        hover
        :items="getFruCollectionInfo"
        :fields="fields"
        show-empty
        :empty-text="$t('global.table.emptyMessage')"
        class="certificates-table"
        data-test-id="fru-table-fruCollection"
      >
        <!-- Expand chevron icon -->
        <template #cell(expandRow)="row">
          <b-button
            variant="link"
            :data-test-id="`hardwareStatus-button-expandChassis-${row.index}`"
            :title="expandRowLabel"
            class="btn-icon-only"
            @click="toggleRowDetails(row)"
          >
            <span class="sr-only">{{ expandRowLabel }}</span>
            <icon-chevron />
          </b-button>
        </template>

        <!-- Health -->
        <template #row-details="{ item, index }">
          <b-container
            fluid
            :data-test-id="`fru-container-rowDetails-${index}`"
          >
            <b-row>
              <b-col>
                <dl v-if="item.id === $t('fru.board_Information')">
                  <dt :data-test-id="`fru-label-boardVersion-${index}`">
                    {{ $t('fru.boardVersion') }}:
                  </dt>
                  <dd :data-test-id="`fru-value-boardVersion-${index}`">
                    {{ item['Board Version'] || $t('global.action.na') }}
                  </dd>
                  <dt :data-test-id="`fru-label-boardLanguageCode-${index}`">
                    {{ $t('fru.boardLanguageCode') }}:
                  </dt>
                  <dd :data-test-id="`fru-value-boardLanguageCode-${index}`">
                    {{
                      item['Board language code']
                        ? $t('fru.lang_' + item['Board language code'])
                        : $t('global.action.na')
                    }}
                  </dd>
                  <dt
                    :data-test-id="`fru-label-boardManufacturerDate-${index}`"
                  >
                    {{ $t('fru.boardManufacturerDate') }} (UTC):
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-boardManufacturerDate-${index}`"
                  >
                    {{
                      formatFruDate(item['Board Mfg Date']) ||
                      $t('global.action.na')
                    }}
                  </dd>
                  <dt :data-test-id="`fru-label-boardManufacturer-${index}`">
                    {{ $t('fru.boardManufacturer') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-boardManufacturer-${index}`"
                  >
                    {{ item['Board Mfg'] || $t('global.action.na') }}
                  </dd>
                  <dt :data-test-id="`fru-label-boardProduct-${index}`">
                    {{ $t('fru.boardProduct') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-boardProduct-${index}`"
                  >
                    {{ item['Board Product'] || $t('global.action.na') }}
                  </dd>
                  <dt :data-test-id="`fru-label-boardSerial-${index}`">
                    {{ $t('fru.boardSerial') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-boardSerial-${index}`"
                  >
                    {{ item['Board Serial'] || $t('global.action.na') }}
                  </dd>
                  <dt :data-test-id="`fru-label-boardPartNumber-${index}`">
                    {{ $t('fru.boardPartNumber') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-boardPartNumber-${index}`"
                  >
                    {{ item['Board Part Number'] || $t('global.action.na') }}
                  </dd>
                </dl>
                <dl v-else>
                  <dt :data-test-id="`fru-label-productLanguageCode-${index}`">
                    {{ $t('fru.productLanguageCode') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-productLanguageCode-${index}`"
                  >
                    {{
                      item['Product language code']
                        ? $t('fru.lang_' + item['Product language code'])
                        : $t('global.action.na')
                    }}
                  </dd>
                  <dt :data-test-id="`fru-label-productManufacturer-${index}`">
                    {{ $t('fru.productManufacturer') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-productManufacturer-${index}`"
                  >
                    {{ item['Product Manufacturer'] || $t('global.action.na') }}
                  </dd>
                  <dt :data-test-id="`fru-label-productName-${index}`">
                    {{ $t('fru.productName') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-productName-${index}`"
                  >
                    {{ item['Product Name'] || $t('global.action.na') }}
                  </dd>
                  <dt :data-test-id="`fru-label-productPartNumber-${index}`">
                    {{ $t('fru.productPartNumber') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-productPartNumber-${index}`"
                  >
                    {{ item['Product Part Number'] || $t('global.action.na') }}
                  </dd>
                  <dt :data-test-id="`fru-label-productVersion-${index}`">
                    {{ $t('fru.productVersion') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-productVersion-${index}`"
                  >
                    {{ item['Product Version'] || $t('global.action.na') }}
                  </dd>
                  <dt :data-test-id="`fru-label-productSerial-${index}`">
                    {{ $t('fru.productSerial') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`fru-value-productSerial-${index}`"
                  >
                    {{ item['Product Serial'] || $t('global.action.na') }}
                  </dd>
                </dl>
              </b-col>
            </b-row>
          </b-container>
        </template>
      </b-table>
    </div>
  </b-container>
</template>

<script>
import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
import BVToastMixin from '@/components/Mixins/BVToastMixin';

import TableRowExpandMixin from '@/components/Mixins/TableRowExpandMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import IconInfoSquare from '@carbon/icons-vue/es/information/20';

export default {
  components: { IconChevron, IconInfoSquare },
  mixins: [
    BVToastMixin,
    TableRowExpandMixin,
    DataFormatterMixin,
    LoadingBarMixin,
  ],
  data() {
    return {
      isBusy: true,
      fields: [
        {
          key: 'expandRow',
          label: '',
          tdClass: 'table-row-expand',
        },
        {
          key: 'id',
          label: this.$t('fru.name'),
        },
      ],
      getFruCollectionInfo: [],
      selectfruDevice: null,
      fruDeviceOptions: [],
      isButtonDisable: false,
    };
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('fru/getFruDeviceInfo')
      .then(() => {
        var fruchassiaData = [];
        fruchassiaData = this.$store.getters['fru/getFruDeviceAvailable'];
        let fruOptionsVal = {};
        if (fruchassiaData.length > 0) {
          fruchassiaData.forEach((val) => {
            fruOptionsVal = {
              value: val,
              text: val['@odata.id'].split('/').pop(),
            };
            this.fruDeviceOptions.push(fruOptionsVal);
            this.selectfruDevice = this.fruDeviceOptions[0].value;
          });
          this.fruDeviceChange(this.selectfruDevice);
        }
      })
      .finally(() => {
        this.endLoader();
      })
      .catch(({ message }) => {
        this.errorToast(message);
      });
  },
  methods: {
    fruDeviceChange(value) {
      this.startLoader();
      this.getFruCollectionInfo = [];
      this.$store
        .dispatch('fru/getFruCollectionInfo', value)
        .then(() => {
          const getFruinfo = this.$store.getters['fru/getFruCollectionInfo'];
          const listBoarddata = {};
          const listProductdata = {};

          if (Array.isArray(getFruinfo?.['FRU Device Description'])) {
            getFruinfo['FRU Device Description'].forEach((item) => {
              const itemvalue = item.split(':');
              if (itemvalue[0].trim().includes('Board')) {
                listBoarddata[itemvalue[0].trim()] = itemvalue[1]
                  ? itemvalue[1].trim()
                  : '';
                listBoarddata.id = this.$t('fru.board_Information');
              } else {
                listProductdata[itemvalue[0].trim()] = itemvalue[1]
                  ? itemvalue[1].trim()
                  : '';
                listProductdata.id = this.$t('fru.product_Information');
              }
            });
          } else {
            listBoarddata.id = this.$t('fru.board_Information');
            listBoarddata['Board Version'] = getFruinfo?.BoardVersion || '';
            listBoarddata['Board language code'] =
              getFruinfo?.BoardLanguageCode || '';
            listBoarddata['Board Mfg Date'] = getFruinfo?.BoardMfgDate || '';
            listBoarddata['Board Mfg'] = getFruinfo?.BoardMfg || '';
            listBoarddata['Board Product'] = getFruinfo?.BoardProduct || '';
            listBoarddata['Board Serial'] = getFruinfo?.BoardSerialNumber || '';
            listBoarddata['Board Part Number'] =
              getFruinfo?.BoardPartNumber || '';

            listProductdata.id = this.$t('fru.product_Information');
            listProductdata['Product language code'] =
              getFruinfo?.ProductLanguageCode || '';
            listProductdata['Product Manufacturer'] =
              getFruinfo?.ProductManufacturer || '';
            listProductdata['Product Name'] = getFruinfo?.ProductName || '';
            listProductdata['Product Part Number'] =
              getFruinfo?.ProductPartNumber || '';
            listProductdata['Product Version'] =
              getFruinfo?.ProductVersion || '';
            listProductdata['Product Serial'] =
              getFruinfo?.ProductSerialNumber || '';
          }

          if (Object.keys(listBoarddata).length > 1) {
            this.getFruCollectionInfo.push(listBoarddata);
          }
          if (Object.keys(listProductdata).length > 1) {
            this.getFruCollectionInfo.push(listProductdata);
          }
        })
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => {
          this.endLoader();
        });
    },
    formatFruDate(dateStr) {
      if (!dateStr || dateStr.length < 15) return this.$t('global.action.na');
      const year = dateStr.slice(0, 4);
      const month = dateStr.slice(4, 6) - 1;
      const day = dateStr.slice(6, 8);
      const hour = dateStr.slice(9, 11);
      const minute = dateStr.slice(11, 13);
      const second = dateStr.slice(13, 15);

      const date = new Date(year, month, day, hour, minute, second);

      const pad = (n) => n.toString().padStart(2, '0');
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    },
  },
};
</script>

<style lang="scss" src="./Fru.scss"></style>
