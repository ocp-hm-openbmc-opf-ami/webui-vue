<template>
  <div class="sensor-graph-card" data-test-id="sensorGraph-card-graph">
    <div class="sensor-graph-header" data-test-id="sensorGraph-header-graph">
      <div class="sensor-graph-header-row">
        <h2
          class="sensor-graph-title"
          data-test-id="sensorGraph-title-sensorName"
        >
          {{ itemData.Name }}
        </h2>
        <div class="sensor-graph-controls sensor-graph-controls-right">
          <div class="sensor-graph-control-group">
            <label
              class="sensor-graph-label"
              data-test-id="sensorGraph-label-interval"
              >{{ $t('pageSensors.sensorgraph.interval') }}</label
            >
            <b-dropdown
              id="hInterval"
              :text="String(form.historyIntervalValue)"
              :disabled="isButtonDisable"
              variant="light"
              class="sensor-graph-select-dropdown"
              toggle-class="sensor-graph-select"
              data-test-id="hInterval-option"
            >
              <b-dropdown-item
                v-for="option in historyIntervalOptions"
                :key="option.value"
                :data-test-id="`sensorGraph-dropdownItem-interval-${option.value}`"
                @click="form.historyIntervalValue = option.value"
              >
                {{ option.text }}
              </b-dropdown-item>
            </b-dropdown>
          </div>
          <div class="sensor-graph-control-group">
            <label
              class="sensor-graph-label"
              data-test-id="sensorGraph-label-frame"
              >{{ $t('pageSensors.sensorgraph.frame') }}</label
            >
            <b-dropdown
              id="timeFrame"
              :text="String(form.timeFrame)"
              :disabled="isButtonDisable"
              variant="light"
              class="sensor-graph-select-dropdown"
              toggle-class="sensor-graph-select"
              data-test-id="timeFrame-option"
            >
              <b-dropdown-item
                v-for="option in timeFrameOptions"
                :key="option.value"
                :data-test-id="`sensorGraph-dropdownItem-frame-${option.value}`"
                @click="form.timeFrame = option.value"
              >
                {{ option.text }}
              </b-dropdown-item>
            </b-dropdown>
          </div>
          <b-button
            data-test-id="sensorGraph-button-historyIntervalInit"
            class="sensor-graph-go-btn"
            :disabled="isButtonDisable"
            @click="historyIntervalInit()"
          >
            {{ $t('pageSensors.sensorgraph.displayGraph') }}
          </b-button>
          <b-button
            data-test-id="sensorGraph-button-initBack"
            class="sensor-graph-back-btn"
            @click="initBack()"
          >
            {{ $t('pageSensors.sensorgraph.back') }}
          </b-button>
        </div>
      </div>
    </div>
    <div
      class="sensor-graph-content"
      data-test-id="sensorGraph-section-content"
    >
      <chart
        v-if="lineDataDone"
        :data="lineData"
        :options="options"
        :type="type"
        data-test-id="sensorGraph-container-chart"
      />
      <b-table
        v-if="powerConsumptionSensors.includes(itemData.Name)"
        class="sensor-graph-table"
        responsive="md"
        hover
        :fields="fields"
        :items="averageVal"
        :empty-text="$t('global.table.emptyMessage')"
        data-test-id="sensorGraph-table-average"
      ></b-table>
    </div>
  </div>
</template>
<script>
import Chart from '@/components/Global/Graph.vue';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: {
    Chart,
  },
  mixins: [LoadingBarMixin],
  props: {
    type: {
      type: String,
      default: '',
    },
    sensorGraphData: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      lineDataDone: false,
      historyIntervalOptions: [
        {
          text: '10',
          value: 10,
        },
        {
          text: '20',
          value: 20,
        },
        {
          text: '30',
          value: 30,
        },
        {
          text: '60',
          value: 60,
        },
      ],
      timeFrameOptions: [
        {
          text: '10',
          value: 10,
        },
        {
          text: '20',
          value: 20,
        },
        {
          text: '30',
          value: 30,
        },
      ],
      form: {
        historyIntervalValue: '',
        timeFrame: '',
      },
      lineData: {},
      options: {
        defaults: {
          borderColor: '#ce3a2f',
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            boxWidth: 25,
            displayColors: false,
            callbacks: {
              title: function (TooltipItem) {
                return TooltipItem[0].label;
              },
              label: function (TooltipItem) {
                return TooltipItem.parsed.y;
              },
            },
            intersect: false,
          },
        },
        responsive: true,
        interaction: {
          intersect: false,
        },
        scales: {
          x: {
            display: true,
            title: {
              display: true,
              text: 'Timestamp',
            },
            defaults: {
              borderColor: 'red',
            },
            ticks: {
              autoSkip: false,
            },
          },
          y: {
            display: true,
            beginAtZero: true,
            title: {
              display: true,
              text: 'Values',
            },
          },
        },
        elements: {
          line: {
            borderColor: '#cf4132',
            borderWidth: 2,
          },
          point: {
            radius: 3,
          },
        },
      },
      itemData: {},
      fields: [
        {
          key: 'minimum',
          label: this.$t('pageSensors.sensorgraph.min'),
          class: 'text-center',
        },
        {
          key: 'maximum',
          label: this.$t('pageSensors.sensorgraph.max'),
          class: 'text-center',
        },
        {
          key: 'average',
          label: this.$t('pageSensors.sensorgraph.average'),
          class: 'text-center',
        },
      ],
      averageVal: [],
      powerConsumptionSensors: [
        'PSU2 Input Power',
        'PSU2 Output Power',
        'Cpu Power Average CPU2',
        'PSU1 Input Power',
        'PSU1 Output Power',
        'Platform Power Average CPU1',
        'Platform Power Average CPU2',
        'Dimm Power Average CPU1',
        'Dimm Power Average CPU2',
        'Cpu Power Average CPU1',
      ],
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
  },
  watch: {
    lineData() {},
  },
  created() {
    this.itemData = this.sensorGraphData;
    this.historyIntervalInit();
  },
  methods: {
    initBack() {
      this.$emit('backSensorPage');
    },
    async sensorData() {
      this.lineDataDone = false;
      this.lineData = {};
      var datasets = [];
      var labels = [];
      var data = [];
      var label = '';
      var chartdata;
      this.lineData.datasets = [];
      this.lineData.labels = [];
      this.itemData = this.$store.getters['sensors/graphSensors'];
      this.itemData.id = this.itemData['@odata.id'];
      this.itemData.SensorReadings.forEach((val) => {
        label = this.timestammptotime(val.Time);
        data.push(val.Value);
        labels.push(label);
      });
      this.form.historyIntervalValue = this.itemData.Interval;
      this.form.timeFrame = this.itemData.TimeFrame;
      chartdata = {
        data: data,
        fill: true,
        borderColor: '#416f89',
        tension: 0.1,
      };
      datasets.push(chartdata);
      this.lineData = {
        labels: labels,
        datasets: datasets,
      };
      this.averageFindingValues();
    },
    getTimeStamp(timeInSeconds) {
      var evtTimeStamp = '';
      var eventDate = new Date(timeInSeconds * 1000);

      var evtMonth = eventDate.getUTCMonth() + 1;
      evtMonth = (evtMonth < 10 ? '0' : '') + evtMonth;
      var evtDate = eventDate.getUTCDate();
      evtDate = (evtDate < 10 ? '0' : '') + evtDate;
      evtTimeStamp =
        evtMonth + '/' + evtDate + '/' + eventDate.getUTCFullYear();

      var evtHours = eventDate.getUTCHours();
      evtHours = (evtHours < 10 ? '0' : '') + evtHours;
      var evtMins = eventDate.getUTCMinutes();
      evtMins = (evtMins < 10 ? '0' : '') + evtMins;
      var evtSecs = eventDate.getUTCSeconds();
      evtSecs = (evtSecs < 10 ? '0' : '') + evtSecs;
      evtTimeStamp += '  ' + evtHours + ':' + evtMins + ':' + evtSecs;
      return evtTimeStamp;
    },

    timestammptotime(unixTimeStamp) {
      // unixTimeStamp to HH:MM:SS format
      var dateFormat = this.getTimeStamp(unixTimeStamp);
      var HHMMSS = dateFormat.split(' ');
      return HHMMSS[2];
    },
    historyIntervalInit() {
      this.startLoader();
      var historyDataParams = {};
      if (this.form.historyIntervalValue == '') {
        historyDataParams = {
          id: this.itemData.id,
        };
        this.$store
          .dispatch('sensors/getTimeInterval', historyDataParams)
          .finally(() => {
            this.sensorData().then(() => {
              this.lineDataDone = true;
            });
            this.endLoader();
          });
      } else {
        historyDataParams = {
          id: this.itemData.id,
          Interval: this.form.historyIntervalValue,
          TimeFrame: this.form.timeFrame,
        };
        this.$store
          .dispatch('sensors/setTimeInterval', historyDataParams)
          .finally(() => {
            this.$store
              .dispatch('sensors/getTimeInterval', historyDataParams)
              .finally(() => {
                this.sensorData().then(() => {
                  this.lineDataDone = true;
                });
                this.endLoader();
              });
          });
      }
    },
    averageFindingValues() {
      this.averageVal = [];
      const max = Math.max(...this.lineData.datasets[0].data);
      const min = Math.min(...this.lineData.datasets[0].data);
      const aveg =
        this.lineData.datasets[0].data.reduce((acc, c) => acc + c, 0) /
        this.lineData.datasets[0].data.length;
      const averageList = {
        average: aveg.toFixed(2),
        minimum: min.toFixed(2),
        maximum: max.toFixed(2),
      };
      this.averageVal.push(averageList);
    },
  },
};
</script>

<style lang="scss" scoped src="./Sensors.scss"></style>
