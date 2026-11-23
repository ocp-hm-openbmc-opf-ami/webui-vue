<template>
  <div class="policies-page">
    <div v-if="policiesOverlay">
      <b-overlay :show="true" opacity="0.6" no-wrap fixed class="full-overlay">
        <template #overlay>
          <div></div>
        </template>
      </b-overlay>
    </div>
    <b-container fluid="xl">
      <div class="policies-header-modern" data-test-id="policies-header-page">
        <div class="policies-header-left">
          <div class="policies-header-title">
            <h1 data-test-id="policies-title-page">
              {{ $t('appPageTitle.policies') }}
              <b-icon-question-circle
                v-b-tooltip.hover
                :title="$t('pagePolicies.helpToggle')"
                data-test-id="policies-icon-helpToggle"
                class="help-toggle-icon ml-2"
                font-scale="1"
                @click="showHelp = !showHelp"
              />
            </h1>
            <p
              class="policies-header-desc"
              data-test-id="policies-text-pageDescription"
            >
              {{ $t('pagePolicies.pageDescription') }}
            </p>
          </div>
        </div>
      </div>
      <!-- Services Policies Card -->
      <div class="policies-section">
        <div class="policies-card">
          <div class="policies-card-header common-p">
            <icon-services class="service-icon mr-2" />
            <span
              class="policies-header-text"
              data-test-id="policies-header-servicesPolicies"
              >{{ $t('pagePolicies.servicesPolicies') }}</span
            >
          </div>
          <div class="config-grid-layout">
            <div class="row">
              <!-- Network Services, Web, Security Policies, and KVM -->
              <div class="col-12 col-lg-6 d-flex flex-column">
                <!-- Network Services -->
                <div class="config-card d-flex flex-column">
                  <div class="policies-card-header common-p">
                    <icon-network class="network-icon mr-2" />
                    <span
                      class="policies-header-text"
                      data-test-id="policies-header-networkServices"
                      >{{ $t('pagePolicies.networkServices') }}</span
                    >
                  </div>
                  <div class="card-body protocols-grid flex-grow-1">
                    <!-- SSH -->
                    <div v-if="!modifySSHPolicyDisabled" class="protocol-card">
                      <div class="protocol-card-header common-p ml-1 mr-1">
                        <span data-test-id="policies-label-ssh">
                          {{ $t('pagePolicies.ssh') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.sshHelp')"
                            data-test-id="policies-icon-sshHelp"
                            class="ml-1 align-middle"
                          />
                        </span>
                        <div class="d-flex align-items-center">
                          <b-form-checkbox
                            id="sshSwitch"
                            v-model="sshProtocolState"
                            data-test-id="policies-toggle-bmcShell"
                            switch
                            :disabled="userPrivilege !== privilegesId.admin"
                            @change="changeSshProtocolState"
                          >
                            <span
                              v-if="sshProtocolState"
                              data-test-id="policies-status-sshEnabled"
                              >{{ $t('global.status.enabled') }}</span
                            >
                            <span
                              v-else
                              data-test-id="policies-status-sshDisabled"
                              >{{ $t('global.status.disabled') }}</span
                            >
                          </b-form-checkbox>
                        </div>
                      </div>
                    </div>
                    <!-- IPMI -->
                    <div class="protocol-card">
                      <div class="protocol-card-header common-p ml-1 mr-1">
                        <span data-test-id="policies-label-ipmi">
                          {{ $t('pagePolicies.ipmi') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.ipmiHelp')"
                            data-test-id="policies-icon-ipmiHelp"
                            class="ml-1 align-middle"
                          />
                        </span>
                        <div class="d-flex align-items-center">
                          <b-form-checkbox
                            id="ipmiSwitch"
                            v-model="ipmiProtocolState"
                            data-test-id="polices-toggle-networkIpmi"
                            switch
                            :disabled="userPrivilege !== privilegesId.admin"
                            @change="changeIpmiProtocolState"
                          >
                            <span
                              v-if="ipmiProtocolState"
                              data-test-id="policies-status-ipmiEnabled"
                              >{{ $t('global.status.enabled') }}</span
                            >
                            <span
                              v-else
                              data-test-id="policies-status-ipmiDisabled"
                              >{{ $t('global.status.disabled') }}</span
                            >
                          </b-form-checkbox>
                        </div>
                      </div>
                    </div>
                    <!-- VTPM -->
                    <div v-if="DisplaySection" class="protocol-card">
                      <div class="protocol-card-header common-p ml-1 mr-1">
                        <span data-test-id="policies-label-vtpm">
                          {{ $t('pagePolicies.vtpm') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.vtpmDescription')"
                            data-test-id="policies-icon-vtpmHelp"
                            class="ml-1 align-middle"
                          />
                        </span>
                        <div class="d-flex align-items-center">
                          <b-form-checkbox
                            id="vtpmSwitch"
                            v-model="vtpmState"
                            data-test-id="policies-toggle-vtpm"
                            switch
                            @change="changeVtpmState"
                          >
                            <span
                              v-if="vtpmState"
                              data-test-id="policies-status-vtpmEnabled"
                              >{{ $t('global.status.enabled') }}</span
                            >
                            <span
                              v-else
                              data-test-id="policies-status-vtpmDisabled"
                              >{{ $t('global.status.disabled') }}</span
                            >
                          </b-form-checkbox>
                        </div>
                      </div>
                    </div>
                    <!-- RTAD -->
                    <div v-if="DisplaySection" class="protocol-card">
                      <div class="protocol-card-header common-p ml-1 mr-1">
                        <span data-test-id="policies-label-rtad">
                          {{ $t('pagePolicies.rtad') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.rtadDescription')"
                            data-test-id="policies-icon-rtadHelp"
                            class="ml-1 align-middle"
                          />
                        </span>
                        <div class="d-flex align-items-center">
                          <b-form-checkbox
                            id="rtadSwitch"
                            v-model="rtadState"
                            data-test-id="policies-toggle-rtad"
                            switch
                            @change="changeRtadState"
                          >
                            <span
                              v-if="rtadState"
                              data-test-id="policies-status-rtadEnabled"
                              >{{ $t('global.status.enabled') }}</span
                            >
                            <span
                              v-else
                              data-test-id="policies-status-rtadDisabled"
                              >{{ $t('global.status.disabled') }}</span
                            >
                          </b-form-checkbox>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="config-card service-settings-card d-flex flex-column"
                >
                  <div class="policies-card-header common-p">
                    <icon-network class="network-icon mr-2" />
                    <span class="policies-header-text">
                      {{ $t('pagePolicies.webMaxSession') }}
                    </span>
                  </div>
                  <div class="card-body protocols-grid">
                    <div class="protocol-card p-2">
                      <div class="protocol-card-body">
                        <div class="vmc-row-single">
                          <div v-if="webPort !== undefined">
                            <label
                              for="input-web-port"
                              class="vmc-input-label"
                              data-test-id="policies-label-webPortValue"
                            >
                              {{ $t('pagePolicies.webPortValue') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                :title="$t('pagePolicies.webPortHelp')"
                                data-test-id="policies-icon-webPortHelp"
                                class="ml-1 align-middle"
                              />
                            </label>
                            <b-form-input
                              id="input-web-port"
                              v-model.number="webPort"
                              data-test-id="input-webPort"
                              type="number"
                              :disabled="userPrivilege !== privilegesId.admin"
                              :state="getValidationState($v.webPort)"
                              class="protocol-input"
                              @input="$v.webPort.$touch()"
                            ></b-form-input>
                            <b-form-invalid-feedback
                              role="alert"
                              data-test-id="policies-text-webPortInvalid"
                              :force-show="
                                getValidationState($v.webPort) === false
                              "
                            >
                              <template v-if="!$v.webPort.required">
                                {{ $t('global.form.fieldRequired') }}
                              </template>
                              <template v-else-if="!$v.webPort.pattern">
                                {{
                                  $t('pagePolicies.webPortValueLimits', {
                                    min: 1,
                                    max: 65535,
                                  })
                                }}
                              </template>
                            </b-form-invalid-feedback>
                          </div>
                          <div>
                            <label
                              for="web-session-timeout"
                              class="vmc-input-label"
                              data-test-id="policies-label-webSessionTimeout"
                            >
                              {{ $t('pagePolicies.webSessionTimeOut') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                :title="
                                  $t('pagePolicies.webSessionTimeoutHelp')
                                "
                                data-test-id="policies-icon-webSessionTimeoutHelp"
                                class="ml-1 align-middle"
                              />
                            </label>
                            <b-form-input
                              id="web-session-timeout"
                              v-model="webSessionTimeoutValue"
                              data-test-id="web-session-timeout"
                              type="number"
                              :disabled="userPrivilege !== privilegesId.admin"
                              :state="
                                getValidationState($v.webSessionTimeoutValue)
                              "
                              class="protocol-input"
                              @input="$v.webSessionTimeoutValue.$touch()"
                            ></b-form-input>
                            <b-form-invalid-feedback
                              role="alert"
                              data-test-id="policies-text-webSessionTimeoutInvalid"
                              :force-show="
                                getValidationState(
                                  $v.webSessionTimeoutValue,
                                ) === false
                              "
                            >
                              <template
                                v-if="!$v.webSessionTimeoutValue.required"
                              >
                                {{ $t('global.form.fieldRequired') }}
                              </template>
                              <template
                                v-else-if="!$v.webSessionTimeoutValue.pattern"
                              >
                                {{
                                  $t('pagePolicies.webSessionTimeoutLimits', {
                                    min: 30,
                                    max: 86400,
                                  })
                                }}
                              </template>
                            </b-form-invalid-feedback>
                          </div>
                          <b-button
                            variant="primary"
                            type="button"
                            data-test-id="button-save-web-configuration"
                            :disabled="
                              userPrivilege !== privilegesId.admin ||
                              savingWebConfiguration
                            "
                            class="policies-save-btn-p config-save-btn"
                            @click="saveWebConfiguration"
                          >
                            <icon-save />
                            {{ $t('global.action.save') }}
                          </b-button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- Security Policies -->
                <div class="config-card d-flex flex-column">
                  <div class="policies-card-header common-p">
                    <icon-security class="security-icon mr-2" />
                    <span
                      class="policies-header-text"
                      data-test-id="policies-header-securityPolicies"
                      >{{ $t('pagePolicies.securityPolicies') }}</span
                    >
                  </div>
                  <div
                    class="card-body protocols-grid flex-grow-1 security-row"
                  >
                    <div class="security-row">
                      <div class="security-col">
                        <label
                          class="security-label"
                          data-test-id="policies-label-complexity"
                        >
                          {{ $t('pagePolicies.complexity') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.complexityDescription')"
                            data-test-id="policies-icon-complexityHelp"
                            class="ml-1 align-middle"
                          />
                        </label>
                        <b-form-select
                          id="complexity"
                          v-model="complexityState"
                          data-test-id="policies-select-complexity"
                          :disabled="userPrivilege !== privilegesId.admin"
                          :options="complexityOptions"
                          class="protocol-input"
                          @change="changeComplexity"
                        ></b-form-select>
                      </div>
                      <div class="security-col">
                        <label
                          class="security-label"
                          data-test-id="policies-label-passwordHistory"
                        >
                          {{ $t('pagePolicies.passwordHistory') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="
                              $t('pagePolicies.passwordHistoryDescription')
                            "
                            data-test-id="policies-icon-passwordHistoryHelp"
                            class="ml-1 align-middle"
                          />
                        </label>
                        <b-form-select
                          id="password-history"
                          v-model="passwordHistoryState"
                          data-test-id="policies-select-passwordHistory"
                          :disabled="userPrivilege !== privilegesId.admin"
                          :options="passwordHistoryOptions"
                          class="protocol-input"
                          @change="changePasswordHistory"
                        ></b-form-select>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="config-card service-settings-card d-flex flex-column"
                >
                  <div class="policies-card-header common-p">
                    <icon-media class="media-icon mr-2" />
                    <span class="policies-header-text">
                      {{ $t('pagePolicies.kvm') }}
                    </span>
                  </div>
                  <div class="card-body sol-bitrate-body">
                    <b-tabs
                      class="sol-bitrate-tabs"
                      nav-class="sol-bitrate-nav"
                      content-class="sol-bitrate-content"
                    >
                      <b-tab :title="$t('pagePolicies.kvm')">
                        <div v-if="isVmediaEnabled" class="protocol-card">
                          <div class="protocol-card-header common-p ml-1 mr-1">
                            <span data-test-id="policies-label-kvm">
                              {{ $t('pagePolicies.kvm') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                :title="$t('pagePolicies.kvmHelp')"
                                data-test-id="policies-icon-kvmHelp"
                                class="ml-1 align-middle"
                              />
                            </span>
                            <div class="d-flex align-items-center">
                              <b-form-checkbox
                                id="kvmSwitch"
                                v-model="kvmState"
                                data-test-id="policies-toggle-kvm-host1"
                                switch
                                :disabled="userPrivilege !== privilegesId.admin"
                                @change="changeKmvState"
                              >
                                <span
                                  v-if="kvmState"
                                  data-test-id="policies-status-kvmEnabled"
                                  >{{ $t('global.status.enabled') }}</span
                                >
                                <span
                                  v-else
                                  data-test-id="policies-status-kvmDisabled"
                                  >{{ $t('global.status.disabled') }}</span
                                >
                              </b-form-checkbox>
                            </div>
                          </div>
                        </div>
                        <div class="protocol-card p-2">
                          <div class="protocol-card-body">
                            <div class="vmc-row-single">
                              <div>
                                <label
                                  for="input-kvm-port"
                                  class="vmc-input-label"
                                  data-test-id="policies-label-kvmPortValue"
                                >
                                  {{ $t('pagePolicies.kvmPortValue') }}
                                  <b-icon-question-circle
                                    v-if="showHelp"
                                    v-b-tooltip.hover
                                    :title="$t('pagePolicies.kvmPortValueHelp')"
                                    data-test-id="policies-icon-kvmPortValueHelp"
                                    class="ml-1 align-middle"
                                  />
                                </label>
                                <b-form-input
                                  id="input-kvm-port"
                                  v-model.number="kvmPort"
                                  data-test-id="input-kvmPort-host1"
                                  type="number"
                                  :disabled="
                                    userPrivilege !== privilegesId.admin
                                  "
                                  :state="getValidationState($v.kvmPort)"
                                  class="protocol-input"
                                  @input="$v.kvmPort.$touch()"
                                ></b-form-input>
                                <b-form-invalid-feedback role="alert">
                                  <template v-if="!$v.kvmPort.required">
                                    {{ $t('global.form.fieldRequired') }}
                                  </template>
                                  <template v-else-if="!$v.kvmPort.pattern">
                                    {{
                                      $t('pagePolicies.kvmPortValueLimits', {
                                        min: 1,
                                        max: 65535,
                                      })
                                    }}
                                  </template>
                                </b-form-invalid-feedback>
                              </div>
                              <div v-if="isKVMEnabled">
                                <label
                                  for="kvm-session-timeout"
                                  class="vmc-input-label"
                                  data-test-id="policies-label-kvmSessionTimeout"
                                >
                                  {{ $t('pagePolicies.kvmSessionTimeOut') }}
                                  <b-icon-question-circle
                                    v-if="showHelp"
                                    v-b-tooltip.hover
                                    :title="
                                      $t('pagePolicies.kvmSessionTimeoutHelp')
                                    "
                                    data-test-id="policies-icon-kvmSessionTimeoutHelp"
                                    class="ml-1 align-middle"
                                  />
                                </label>
                                <b-form-input
                                  id="kvm-session-timeout"
                                  v-model="kvmSessionTimeOutValue"
                                  data-test-id="kvm-session-timeout"
                                  type="number"
                                  :placeholder="
                                    $t('global.status.notAvailable')
                                  "
                                  :disabled="
                                    userPrivilege !== privilegesId.admin
                                  "
                                  :state="
                                    getValidationState(
                                      $v.kvmSessionTimeOutValue,
                                    )
                                  "
                                  class="protocol-input"
                                  @input="$v.kvmSessionTimeOutValue.$touch()"
                                ></b-form-input>
                                <b-form-invalid-feedback role="alert">
                                  <template
                                    v-if="!$v.kvmSessionTimeOutValue.required"
                                  >
                                    {{ $t('global.form.fieldRequired') }}
                                  </template>
                                  <template
                                    v-else-if="
                                      !$v.kvmSessionTimeOutValue.pattern
                                    "
                                  >
                                    {{
                                      $t('pagePolicies.kvmTimeoutValueLimits', {
                                        min: 30,
                                        max: 86400,
                                      })
                                    }}
                                  </template>
                                </b-form-invalid-feedback>
                              </div>
                              <b-button
                                variant="primary"
                                type="button"
                                data-test-id="button-save-kvm-configuration"
                                :disabled="
                                  userPrivilege !== privilegesId.admin ||
                                  savingKvmConfiguration
                                "
                                class="policies-save-btn-p config-save-btn"
                                @click="saveKvmConfiguration"
                              >
                                <icon-save />
                                {{ $t('global.action.save') }}
                              </b-button>
                            </div>
                          </div>
                        </div>
                      </b-tab>
                      <b-tab
                        v-if="isMultiHostEnabled"
                        :title="$t('pagePolicies.policeskvm1')"
                      >
                        <div v-if="isVmediaEnabled" class="protocol-card">
                          <div class="protocol-card-header common-p ml-1 mr-1">
                            <span data-test-id="policies-label-kvm-host2">
                              {{ $t('pagePolicies.policeskvm1') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                :title="$t('pagePolicies.kvmHelp')"
                                data-test-id="policies-icon-kvmHelp-host2"
                                class="ml-1 align-middle"
                              />
                            </span>
                            <b-form-checkbox
                              id="kvmSwitch-host2"
                              v-model="kvmStateHost2"
                              data-test-id="policies-toggle-kvm-host2"
                              switch
                              :disabled="userPrivilege !== privilegesId.admin"
                              @change="changeKmvStateHost2"
                            >
                              <span
                                v-if="kvmStateHost2"
                                data-test-id="policies-status-kvmEnabled-host2"
                              >
                                {{ $t('global.status.enabled') }}
                              </span>
                              <span
                                v-else
                                data-test-id="policies-status-kvmDisabled-host2"
                              >
                                {{ $t('global.status.disabled') }}
                              </span>
                            </b-form-checkbox>
                          </div>
                        </div>
                        <div class="protocol-card p-2">
                          <div class="protocol-card-body">
                            <div class="vmc-row-single">
                              <div>
                                <label
                                  for="input-kvm-port-host2"
                                  class="vmc-input-label"
                                  data-test-id="policies-label-kvmPortValue-host2"
                                >
                                  {{ $t('pagePolicies.kvmPortValue') }}
                                  <b-icon-question-circle
                                    v-if="showHelp"
                                    v-b-tooltip.hover
                                    :title="$t('pagePolicies.kvmPortValueHelp')"
                                    data-test-id="policies-icon-kvmPortValueHelp-host2"
                                    class="ml-1 align-middle"
                                  />
                                </label>
                                <b-form-input
                                  id="input-kvm-port-host2"
                                  v-model.number="kvmPortHost2"
                                  data-test-id="input-kvmPort-host2"
                                  type="number"
                                  :disabled="
                                    userPrivilege !== privilegesId.admin
                                  "
                                  :state="getValidationState($v.kvmPortHost2)"
                                  class="protocol-input"
                                  @input="$v.kvmPortHost2.$touch()"
                                ></b-form-input>
                              </div>
                              <div v-if="isKVMEnabled">
                                <label
                                  for="kvm-session-timeout-host2"
                                  class="vmc-input-label"
                                  data-test-id="policies-label-kvmSessionTimeout-host2"
                                >
                                  {{ $t('pagePolicies.kvm1SessionTimeOut') }}
                                  <b-icon-question-circle
                                    v-if="showHelp"
                                    v-b-tooltip.hover
                                    :title="
                                      $t('pagePolicies.kvmSessionTimeoutHelp')
                                    "
                                    data-test-id="policies-icon-kvmSessionTimeoutHelp-host2"
                                    class="ml-1 align-middle"
                                  />
                                </label>
                                <b-form-input
                                  id="kvm-session-timeout-host2"
                                  v-model="kvmSessionTimeOutValueHost2"
                                  data-test-id="kvm-session-timeout-host2"
                                  type="number"
                                  :placeholder="
                                    $t('global.status.notAvailable')
                                  "
                                  :disabled="
                                    userPrivilege !== privilegesId.admin
                                  "
                                  :state="
                                    getValidationState(
                                      $v.kvmSessionTimeOutValueHost2,
                                    )
                                  "
                                  class="protocol-input"
                                  @input="
                                    $v.kvmSessionTimeOutValueHost2.$touch()
                                  "
                                ></b-form-input>
                              </div>
                              <b-button
                                variant="primary"
                                type="button"
                                data-test-id="button-save-kvm-configuration-host2"
                                :disabled="
                                  userPrivilege !== privilegesId.admin ||
                                  savingKvmConfigurationHost2
                                "
                                class="policies-save-btn-p config-save-btn"
                                @click="saveKvmConfiguration('host2')"
                              >
                                <icon-save />
                                {{ $t('global.action.save') }}
                              </b-button>
                            </div>
                          </div>
                        </div>
                      </b-tab>
                    </b-tabs>
                  </div>
                </div>
              </div>
              <!-- Virtual Media & Console + SOL SSH -->
              <div class="col-12 col-lg-6 d-flex flex-column">
                <!-- Virtual Media & Console -->
                <div
                  v-if="isVmediaEnabled"
                  class="config-card service-settings-card d-flex flex-column"
                >
                  <div class="policies-card-header common-p">
                    <icon-media class="media-icon mr-2" />
                    <span
                      class="policies-header-text"
                      data-test-id="policies-header-virtualMediaConsole"
                      >{{ $t('pagePolicies.virtualMediaConsole') }}</span
                    >
                  </div>
                  <div class="card-body sol-bitrate-body">
                    <b-tabs
                      class="sol-bitrate-tabs"
                      nav-class="sol-bitrate-nav"
                      content-class="sol-bitrate-content"
                    >
                      <b-tab
                        v-for="media in virtualMediaTabs"
                        :key="media.id"
                        :title="media.title"
                      >
                        <div class="protocol-card">
                          <div class="protocol-card-header common-p ml-1 mr-1">
                            <span
                              :data-test-id="
                                media.id === 'host1'
                                  ? 'policies-label-enableVmc'
                                  : 'policies-label-enableVmc-host2'
                              "
                            >
                              {{ media.title }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                :title="$t('pagePolicies.vmcHelp')"
                                :data-test-id="
                                  media.id === 'host1'
                                    ? 'policies-icon-vmcHelp'
                                    : 'policies-icon-vmcHelp-host2'
                                "
                                class="ml-1 align-middle"
                              />
                            </span>
                            <div class="d-flex align-items-center">
                              <b-form-checkbox
                                :id="
                                  media.id === 'host1'
                                    ? 'vmcSwitch'
                                    : 'vmcSwitch-host2'
                                "
                                :checked="media.enabled"
                                :data-test-id="`policies-toggle-vmc-${media.id}`"
                                switch
                                :disabled="
                                  userPrivilege === privilegesId.readOnly
                                "
                                @change="
                                  media.id === 'host2'
                                    ? changeVmcStateHost2($event)
                                    : changeVmcState($event)
                                "
                              >
                                <span
                                  v-if="media.enabled"
                                  :data-test-id="
                                    media.id === 'host1'
                                      ? 'policies-status-vmc'
                                      : 'policies-status-vmc-host2'
                                  "
                                >
                                  {{ $t('global.status.enabled') }}
                                </span>
                                <span
                                  v-else
                                  :data-test-id="
                                    media.id === 'host1'
                                      ? 'policies-status-vmc'
                                      : 'policies-status-vmc-host2'
                                  "
                                >
                                  {{ $t('global.status.disabled') }}
                                </span>
                              </b-form-checkbox>
                            </div>
                          </div>
                        </div>
                        <div
                          v-if="media.enabled && !isMultiHostEnabled"
                          class="protocol-card p-2"
                        >
                          <div class="protocol-card-body">
                            <div class="vmc-row-single">
                              <div>
                                <label
                                  :for="
                                    media.id === 'host1'
                                      ? 'input-vm-interval'
                                      : 'input-vm-interval-host2'
                                  "
                                  class="vmc-input-label"
                                  :data-test-id="
                                    media.id === 'host1'
                                      ? 'policies-label-retryInterval'
                                      : 'policies-label-retryInterval-host2'
                                  "
                                >
                                  {{ $t('pagePolicies.retryInterval') }}
                                  <b-icon-question-circle
                                    v-if="showHelp"
                                    v-b-tooltip.hover
                                    :title="
                                      $t('pagePolicies.vmRetryIntervalHelp')
                                    "
                                    :data-test-id="
                                      media.id === 'host1'
                                        ? 'policies-icon-vmRetryIntervalHelp'
                                        : 'policies-icon-vmRetryIntervalHelp-host2'
                                    "
                                    class="ml-1 align-middle"
                                  />
                                </label>
                                <b-form-input
                                  :id="
                                    media.id === 'host1'
                                      ? 'input-vm-interval'
                                      : 'input-vm-interval-host2'
                                  "
                                  v-model="media.values.vmInterval"
                                  :disabled="
                                    userPrivilege === privilegesId.readOnly
                                  "
                                  :data-test-id="`input-vminterval-${media.id}`"
                                  :state="
                                    getValidationState(
                                      $v[media.validationKey].vmInterval,
                                    )
                                  "
                                  class="protocol-input"
                                  inputmode="numeric"
                                  :formatter="digitsOnly"
                                  @input="
                                    $v[media.validationKey].vmInterval.$touch()
                                  "
                                ></b-form-input>
                                <b-form-invalid-feedback
                                  role="alert"
                                  :force-show="
                                    getValidationState(
                                      $v[media.validationKey].vmInterval,
                                    ) === false
                                  "
                                >
                                  <template
                                    v-if="
                                      !$v[media.validationKey].vmInterval
                                        .required
                                    "
                                  >
                                    {{ $t('global.form.fieldRequired') }}
                                  </template>
                                  <template
                                    v-else-if="
                                      !$v[media.validationKey].vmInterval
                                        .pattern
                                    "
                                  >
                                    {{
                                      $t('pagePolicies.kvmTimeoutValueLimits', {
                                        min: 15,
                                        max: 30,
                                      })
                                    }}
                                  </template>
                                </b-form-invalid-feedback>
                              </div>
                              <div>
                                <label
                                  :for="
                                    media.id === 'host1'
                                      ? 'input-vm-count'
                                      : 'input-vm-count-host2'
                                  "
                                  class="vmc-input-label"
                                  :data-test-id="
                                    media.id === 'host1'
                                      ? 'policies-label-retryCount'
                                      : 'policies-label-retryCount-host2'
                                  "
                                >
                                  {{ $t('pagePolicies.retryCount') }}
                                  <b-icon-question-circle
                                    v-if="showHelp"
                                    v-b-tooltip.hover
                                    :title="$t('pagePolicies.vmRetryCountHelp')"
                                    :data-test-id="
                                      media.id === 'host1'
                                        ? 'policies-icon-vmRetryCountHelp'
                                        : 'policies-icon-vmRetryCountHelp-host2'
                                    "
                                    class="ml-1 align-middle"
                                  />
                                </label>
                                <b-form-input
                                  :id="
                                    media.id === 'host1'
                                      ? 'input-vm-count'
                                      : 'input-vm-count-host2'
                                  "
                                  v-model="media.values.vmCount"
                                  :data-test-id="`input-vmcount-${media.id}`"
                                  :disabled="
                                    userPrivilege === privilegesId.readOnly
                                  "
                                  :state="
                                    getValidationState(
                                      $v[media.validationKey].vmCount,
                                    )
                                  "
                                  class="protocol-input"
                                  inputmode="numeric"
                                  :formatter="digitsOnly"
                                  @input="
                                    $v[media.validationKey].vmCount.$touch()
                                  "
                                ></b-form-input>
                                <b-form-invalid-feedback
                                  role="alert"
                                  :force-show="
                                    getValidationState(
                                      $v[media.validationKey].vmCount,
                                    ) === false
                                  "
                                >
                                  <template
                                    v-if="
                                      !$v[media.validationKey].vmCount.required
                                    "
                                  >
                                    {{ $t('global.form.fieldRequired') }}
                                  </template>
                                  <template
                                    v-else-if="
                                      !$v[media.validationKey].vmCount.pattern
                                    "
                                  >
                                    {{
                                      $t('pagePolicies.kvmPortValueLimits', {
                                        min: 3,
                                        max: 6,
                                      })
                                    }}
                                  </template>
                                </b-form-invalid-feedback>
                              </div>
                              <b-button
                                variant="primary"
                                type="button"
                                :disabled="
                                  userPrivilege === privilegesId.readOnly
                                "
                                :data-test-id="`button-saveVMReconnectValues-${media.id}`"
                                class="policies-save-btn-p config-save-btn"
                                @click="
                                  media.id === 'host2'
                                    ? saveVMReconnectValuesHost2()
                                    : saveVMReconnectValues()
                                "
                              >
                                <icon-save />
                                {{ $t('global.action.save') }}
                              </b-button>
                            </div>
                          </div>
                        </div>
                      </b-tab>
                    </b-tabs>
                  </div>
                </div>
                <!-- SOL SSH -->
                <div
                  v-if="!isMultiSolMode"
                  class="config-card d-flex flex-column"
                >
                  <div class="policies-card-header common-p">
                    <icon-terminal class="terminal-icon mr-2" />
                    <span
                      class="policies-header-text"
                      data-test-id="policies-header-solSsh"
                      >{{ $t('pagePolicies.solssh') }}</span
                    >
                  </div>
                  <div class="card-body protocols-grid flex-grow-1">
                    <div class="protocol-card-snmp">
                      <div class="protocol-card-header common-p mb-3 ml-3">
                        <span
                          class="ml-3 align-middle"
                          data-test-id="policies-label-solSshEnabling"
                        >
                          {{ $t('pagePolicies.solSshEnabling') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.solSshHelp')"
                            data-test-id="policies-icon-solSshHelp"
                            class="ml-1 align-middle"
                          />
                        </span>
                        <b-form-checkbox
                          id="solSwitch"
                          v-model="solState"
                          class="custom-switch-solssh"
                          data-test-id="policies-toggle-sol"
                          switch
                          :disabled="userPrivilege === privilegesId.readOnly"
                          @change="changeSOLState"
                        >
                          <span
                            v-if="solState"
                            data-test-id="policies-status-solEnabled"
                            >{{ $t('global.status.enabled') }}</span
                          >
                          <span
                            v-else
                            data-test-id="policies-status-solDisabled"
                            >{{ $t('global.status.disabled') }}</span
                          >
                        </b-form-checkbox>
                      </div>
                      <div class="protocol-card-body">
                        <div
                          v-if="solState && !isMultiSolMode"
                          class="protocol-port mt-2"
                        >
                          <span data-test-id="policies-label-solSshPort">
                            {{ $t('pagePolicies.solSshPortLabel') }}
                            <b-icon-question-circle
                              v-if="showHelp"
                              v-b-tooltip.hover
                              :title="$t('pagePolicies.solSshPortLabelHelp')"
                              data-test-id="policies-icon-solSshPortHelp"
                              class="ml-1 align-middle"
                            />
                          </span>
                          <div class="common-p mt-1">
                            <b-form-input
                              id="input-solSsh-port"
                              v-model.number="solSshPort"
                              data-test-id="input-solSshPort"
                              type="number"
                              :disabled="
                                userPrivilege === privilegesId.readOnly
                              "
                              :state="getValidationState($v.solSshPort)"
                              class="protocol-input mr-2"
                              @input="$v.solSshPort.$touch()"
                            ></b-form-input>
                            <b-button
                              variant="primary"
                              type="submit"
                              :disabled="
                                userPrivilege === privilegesId.readOnly
                              "
                              data-test-id="power-button-saveIpmiPortValue"
                              class="policies-save-btn-p config-save-btn"
                              @click="saveSolSshPortValue"
                            >
                              <icon-save />
                              {{ $t('global.action.save') }}
                            </b-button>
                          </div>
                          <b-form-invalid-feedback
                            role="alert"
                            data-test-id="policies-text-solSshPortInvalid"
                            :force-show="
                              getValidationState($v.solSshPort) === false
                            "
                          >
                            <template v-if="!$v.solSshPort.required">
                              {{ $t('global.form.fieldRequired') }}
                            </template>
                            <template v-else-if="!$v.solSshPort.pattern">
                              {{
                                $t('pagePolicies.solSshPortValueLimits', {
                                  min: 1,
                                  max: 65535,
                                })
                              }}
                            </template>
                          </b-form-invalid-feedback>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- Multi SOL SSH -->
                <div
                  v-if="isMultiSolMode"
                  class="config-card d-flex flex-column"
                >
                  <div class="policies-card-header common-p">
                    <icon-terminal class="terminal-icon mr-2" />
                    <span
                      class="policies-header-text"
                      data-test-id="policies-header-multiSolSsh"
                      >{{ $t('pagePolicies.multiSolSsh') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        :title="$t('pagePolicies.multiSolSshDescription')"
                        data-test-id="policies-icon-multiSolSshHelp"
                        class="ml-1 align-middle"
                      />
                    </span>
                  </div>
                  <div class="card-body flex-grow-1 sol-bitrate-body">
                    <b-tabs
                      class="sol-bitrate-tabs"
                      nav-class="sol-bitrate-nav"
                      content-class="sol-bitrate-content"
                    >
                      <b-tab
                        v-for="console in multiSolConsoleTabs"
                        :key="console.id"
                        :title="console.title"
                      >
                        <div
                          v-if="console.services.length > 0"
                          class="protocol-card p-2"
                        >
                          <div class="protocol-card-body">
                            <div class="row">
                              <div
                                v-for="solService in console.services"
                                :key="solService.Id"
                                class="col-6 mb-2"
                              >
                                <div class="max-session-service-item">
                                  <div
                                    class="d-flex align-items-center justify-content-between py-1 px-2"
                                  >
                                    <span
                                      class="switch-label"
                                      :data-test-id="
                                        console.id === 'sol'
                                          ? `policies-label-solSshService-${solService.Id}`
                                          : `policies-label-solSshService-${solService.Id}-host2`
                                      "
                                    >
                                      {{
                                        $t('pagePolicies.solSshService', {
                                          solId: solService.Id,
                                        })
                                      }}
                                    </span>
                                    <div class="d-flex align-items-center">
                                      <b-form-checkbox
                                        :id="`${console.id === 'sol1' ? 'solSwitch-host2' : 'solSwitch'}-${solService.Id}`"
                                        :checked="!solService.Masked"
                                        :data-test-id="`policies-toggle-${console.id}-${solService.Id}`"
                                        switch
                                        size="sm"
                                        :disabled="
                                          userPrivilege ===
                                          privilegesId.readOnly
                                        "
                                        class="mb-0 compact-switch"
                                        @change="
                                          console.id === 'sol1'
                                            ? changeMultiSOLStateHost2(
                                                solService.Id,
                                                $event,
                                              )
                                            : changeMultiSOLState(
                                                solService.Id,
                                                $event,
                                              )
                                        "
                                      >
                                        <span class="sr-only">
                                          {{
                                            $t('pagePolicies.solSshService', {
                                              solId: solService.Id,
                                            })
                                          }}
                                        </span>
                                      </b-form-checkbox>
                                      <span
                                        :class="[
                                          'service-status',
                                          solService.Masked
                                            ? 'text-muted'
                                            : 'text-primary font-weight-bold',
                                        ]"
                                        :data-test-id="
                                          console.id === 'sol'
                                            ? `policies-status-solSshService-${solService.Id}`
                                            : `policies-status-solSshService-${solService.Id}-host2`
                                        "
                                      >
                                        {{
                                          solService.Masked
                                            ? $t('global.status.disabled')
                                            : $t('global.status.enabled')
                                        }}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </b-tab>
                    </b-tabs>
                  </div>
                </div>
              </div>
              <!-- End right column -->
            </div>
          </div>
        </div>
      </div>
      <!-- Combined card for Network Protocols, Max Session Service Information, and Configuration Policies -->
      <div class="policies-section">
        <div class="policies-card">
          <div class="policies-card-header center-header">
            <div class="center-header common-p">
              <icon-config class="mr-2" />
              <span data-test-id="policies-header-configurationPolicies">{{
                $t('pagePolicies.configurationPolicies')
              }}</span>
            </div>
          </div>
          <div class="config-grid-layout">
            <div class="row">
              <!-- Network Protocols Card -->
              <div class="col-12 col-lg-4 d-flex">
                <div class="config-card d-flex flex-column network-protocols">
                  <div class="policies-card-header common-p network-protocols">
                    <icon-protocol class="icon-white mr-2" />
                    <span data-test-id="policies-header-networkProtocols">{{
                      $t('pagePolicies.networkProtocols')
                    }}</span>
                  </div>
                  <div
                    class="card-body protocols-grid flex-grow-1 p-2 network-protocols"
                  >
                    <!-- SSDP -->
                    <div
                      class="protocol-card d-flex align-items-center justify-content-between network-protocols"
                    >
                      <div class="d-flex align-items-center">
                        <icon-ssdp class="icon-white mr-2" />
                        <span
                          class="protocol-label"
                          data-test-id="policies-label-ssdpProtocol"
                        >
                          {{ $t('pagePolicies.ssdpProtocol') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.ssdpProtocolHelp')"
                            data-test-id="policies-icon-ssdpProtocolHelp"
                            class="ml-1 align-middle icon-white"
                          />
                        </span>
                      </div>
                      <div class="d-flex align-items-center">
                        <b-form-checkbox
                          id="ssdpSwitch"
                          v-model="ssdpState"
                          data-test-id="policies-toggle-ssdp"
                          switch
                          :disabled="userPrivilege !== privilegesId.admin"
                          @change="changeSSDPLState"
                        >
                          <span
                            v-if="ssdpState"
                            data-test-id="policies-status-ssdpEnabled"
                            >{{ $t('global.status.enabled') }}</span
                          >
                          <span
                            v-else
                            data-test-id="policies-status-ssdpDisabled"
                            >{{ $t('global.status.disabled') }}</span
                          >
                        </b-form-checkbox>
                        <span
                          v-if="ssdpState"
                          class="protocol-port ml-3 network-protocols"
                          data-test-id="policies-value-ssdpPort"
                        >
                          {{ $t('pagePolicies.SsdpPortLabel') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.SsdpPortLabelHelp')"
                            data-test-id="policies-icon-ssdpPortHelp"
                            class="ml-1 align-middle icon-white"
                          />
                          : {{ ssdpPortValue }}
                        </span>
                      </div>
                    </div>
                    <!-- SNMP -->
                    <div class="protocol-card-snmp network-protocols">
                      <div
                        class="protocol-card-snmp1 d-flex align-items-center justify-content-between"
                      >
                        <div class="d-flex align-items-center pl-2">
                          <icon-snmp class="icon-white mr-2" />
                          <span
                            class="protocol-label"
                            data-test-id="policies-label-snmpProtocol"
                          >
                            {{ $t('pagePolicies.snmpProtocol') }}
                            <b-icon-question-circle
                              v-if="showHelp"
                              v-b-tooltip.hover
                              :title="$t('pagePolicies.snmpProtocolHelp')"
                              data-test-id="policies-icon-snmpProtocolHelp"
                              class="ml-1 align-middle icon-white"
                            />
                          </span>
                        </div>
                        <b-form-checkbox
                          id="snmpSwitch"
                          v-model="snmpState"
                          data-test-id="policies-toggle-snmp"
                          switch
                          :disabled="userPrivilege !== privilegesId.admin"
                          calass="switch-snmp"
                          @change="changeSNMPState"
                        >
                          <span
                            v-if="snmpState"
                            data-test-id="policies-status-snmpEnabled"
                            >{{ $t('global.status.enabled') }}</span
                          >
                          <span
                            v-else
                            data-test-id="policies-status-snmpDisabled"
                            >{{ $t('global.status.disabled') }}</span
                          >
                        </b-form-checkbox>
                      </div>
                    </div>
                    <!-- SNMPv1 -->
                    <div
                      class="protocol-card d-flex align-items-center justify-content-between network-protocols"
                    >
                      <span
                        class="protocol-label ml-3"
                        data-test-id="policies-label-snmpv1"
                        >{{ $t('pagePolicies.snmpv1Description') }}</span
                      >
                      <b-form-checkbox
                        id="snmpv1Switch"
                        v-model="snmpv1State"
                        data-test-id="policies-toggle-snmpv1"
                        switch
                        :disabled="userPrivilege !== privilegesId.admin"
                        @change="changeSNMPv1State"
                      >
                        <span
                          v-if="snmpv1State"
                          data-test-id="policies-status-snmpv1Enabled"
                          >{{ $t('global.status.enabled') }}</span
                        >
                        <span
                          v-else
                          data-test-id="policies-status-snmpv1Disabled"
                          >{{ $t('global.status.disabled') }}</span
                        >
                      </b-form-checkbox>
                    </div>
                    <!-- SNMPv2c -->
                    <div
                      class="protocol-card d-flex align-items-center justify-content-between network-protocols"
                    >
                      <span
                        class="protocol-label ml-3"
                        data-test-id="policies-label-snmpv2c"
                        >{{ $t('pagePolicies.snmpv2cDescription') }}</span
                      >
                      <b-form-checkbox
                        id="snmpv2cSwitch"
                        v-model="snmpv2cState"
                        data-test-id="policies-toggle-snmpv2c"
                        switch
                        :disabled="userPrivilege !== privilegesId.admin"
                        @change="changeSNMPv2cState"
                      >
                        <span
                          v-if="snmpv2cState"
                          data-test-id="policies-status-snmpv2cEnabled"
                          >{{ $t('global.status.enabled') }}</span
                        >
                        <span
                          v-else
                          data-test-id="policies-status-snmpv2cDisabled"
                          >{{ $t('global.status.disabled') }}</span
                        >
                      </b-form-checkbox>
                    </div>
                    <!-- SNMPv3 -->
                    <div
                      class="protocol-card d-flex align-items-center justify-content-between network-protocols"
                    >
                      <span
                        class="protocol-label ml-3"
                        data-test-id="policies-label-snmpv3"
                        >{{ $t('pagePolicies.snmpv3Description') }}</span
                      >
                      <b-form-checkbox
                        id="snmpv3Switch"
                        v-model="snmpv3State"
                        data-test-id="policies-toggle-snmpv3"
                        switch
                        :disabled="userPrivilege !== privilegesId.admin"
                        @change="changeSNMPv3State"
                      >
                        <span
                          v-if="snmpv3State"
                          data-test-id="policies-status-snmpv3Enabled"
                          >{{ $t('global.status.enabled') }}</span
                        >
                        <span
                          v-else
                          data-test-id="policies-status-snmpv3Disabled"
                          >{{ $t('global.status.disabled') }}</span
                        >
                      </b-form-checkbox>
                    </div>
                    <!-- SNMP Trap -->
                    <div
                      class="protocol-card d-flex align-items-center justify-content-between network-protocols"
                    >
                      <span
                        class="protocol-label ml-3"
                        data-test-id="policies-label-snmpTrap"
                        >{{ $t('pageSnmp.snmpTrap') }}</span
                      >
                      <b-form-checkbox
                        id="snmpTrapSwitch"
                        v-model="snmpTrapState"
                        data-test-id="policies-toggle-snmp-trap"
                        switch
                        :disabled="userPrivilege !== privilegesId.admin"
                        @change="changeSNMPTrapState"
                      >
                        <span
                          v-if="snmpTrapState"
                          data-test-id="policies-status-snmpTrapEnabled"
                          >{{ $t('global.status.enabled') }}</span
                        >
                        <span
                          v-else
                          data-test-id="policies-status-snmpTrapDisabled"
                          >{{ $t('global.status.disabled') }}</span
                        >
                      </b-form-checkbox>
                    </div>
                    <!-- FIPS -->
                    <div
                      class="protocol-card d-flex align-items-center justify-content-between network-protocols"
                    >
                      <div class="d-flex align-items-center">
                        <icon-fips class="icon-white mr-2" />
                        <span data-test-id="policies-label-openSslFips">
                          {{ $t('pagePolicies.openSslFipsLable') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.openSslFipsLableHelp')"
                            data-test-id="policies-icon-openSslFipsHelp"
                            class="ml-1 align-middle icon-white"
                          />
                        </span>
                      </div>
                      <b-form-checkbox
                        id="sslFipsSwitch"
                        v-model="openSslFipsState"
                        data-test-id="policies-toggle-openSslFips"
                        switch
                        :disabled="userPrivilege !== privilegesId.admin"
                        class="ml-auto"
                        @change="changeOpenSslFipsState"
                      >
                        <span
                          v-if="openSslFipsState"
                          data-test-id="policies-status-openSslFipsEnabled"
                          >{{ $t('global.status.enabled') }}</span
                        >
                        <span
                          v-else
                          data-test-id="policies-status-openSslFipsDisabled"
                          >{{ $t('global.status.disabled') }}</span
                        >
                      </b-form-checkbox>
                    </div>
                  </div>
                </div>
              </div>
              <!-- SOL Configuration -->
              <div
                v-if="isSolEnabled"
                class="col-12 col-lg-4 d-flex flex-column"
              >
                <div
                  class="config-card config-card-auto bit-rate-card d-flex flex-column"
                >
                  <div class="policies-card-header common-p">
                    <icon-timeout class="icon-white mr-2" /><span>{{
                      $t('pagePolicies.solBitRate')
                    }}</span>
                  </div>
                  <div class="card-body sol-bitrate-body bit-rate-body">
                    <b-tabs
                      class="sol-bitrate-tabs"
                      nav-class="sol-bitrate-nav"
                      content-class="sol-bitrate-content"
                    >
                      <b-tab :title="$t('pagePolicies.solBitRateTab')">
                        <label
                          for="sol-baudRate"
                          class="session-timeout-label"
                          data-test-id="policies-label-solBitRate"
                        >
                          {{ $t('pagePolicies.solBitRate') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.solBitRateHelp')"
                            data-test-id="policies-icon-solBitRateHelp"
                            class="ml-1 align-middle icon-white"
                          />
                        </label>
                        <div class="sol-bitrate-controls">
                          <b-form-select
                            id="sol-baudRate"
                            v-model="baudRateState"
                            :disabled="userPrivilege !== privilegesId.admin"
                            data-test-id="sol-select-baudRate"
                            :options="baudRateOptions"
                            class="protocol-input sol-select-baudRate"
                          >
                            <template #first>
                              <b-form-select-option :value="null" disabled>
                                {{ $t('pagePolicies.selectBitRate') }}
                              </b-form-select-option>
                            </template>
                          </b-form-select>
                          <b-button
                            variant="primary"
                            type="button"
                            :disabled="userPrivilege !== privilegesId.admin"
                            data-test-id="sol-button-saveBaudRateValue"
                            class="policies-save-btn-p config-save-btn"
                            @click="saveBaudRateValue"
                          >
                            <icon-save />
                            {{ $t('global.action.save') }}
                          </b-button>
                        </div>
                      </b-tab>
                      <b-tab
                        v-if="isMultiHostEnabled"
                        :title="$t('pagePolicies.sol1BitRateTab')"
                      >
                        <label
                          for="sol1-baudRate"
                          class="session-timeout-label"
                          data-test-id="policies-label-solBitRate-host2"
                        >
                          {{ $t('pagePolicies.solBitRate') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pagePolicies.solBitRateHelp')"
                            data-test-id="policies-icon-solBitRateHelp-host2"
                            class="ml-1 align-middle icon-white"
                          />
                        </label>
                        <div class="sol-bitrate-controls">
                          <b-form-select
                            id="sol1-baudRate"
                            v-model="baudRate1State"
                            :disabled="userPrivilege !== privilegesId.admin"
                            data-test-id="sol1-select-baudRate"
                            :options="baudRateOptions"
                            class="protocol-input sol-select-baudRate"
                          >
                            <template #first>
                              <b-form-select-option :value="null" disabled>
                                {{ $t('pagePolicies.selectBitRate') }}
                              </b-form-select-option>
                            </template>
                          </b-form-select>
                          <b-button
                            variant="primary"
                            type="button"
                            :disabled="userPrivilege !== privilegesId.admin"
                            data-test-id="sol1-button-saveBaudRateValue"
                            class="policies-save-btn-p config-save-btn"
                            @click="saveBaudRate1Value"
                          >
                            <icon-save />
                            {{ $t('global.action.save') }}
                          </b-button>
                        </div>
                      </b-tab>
                    </b-tabs>
                  </div>
                </div>
              </div>
              <!-- Max Session Service Information Card -->
              <div class="col-12 col-lg-4 d-flex">
                <div class="config-card d-flex flex-column">
                  <div class="policies-card-header common-p py-2">
                    <icon-maxsession class="icon-white mr-2" /><span
                      class="max-session-title"
                      data-test-id="policies-header-maxSession"
                      >{{ $t('pagePolicies.maxSession') }}</span
                    >
                  </div>
                  <div class="card-body max-session-grid p-2 flex-grow-1">
                    <div
                      v-for="field in maxSessionServicesField"
                      :key="field.key"
                      class="max-session-row-exact py-2"
                    >
                      <span
                        class="max-session-label-exact"
                        :data-test-id="`policies-label-${field.key}`"
                      >
                        {{ field.label }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="
                            $t('pagePolicies.' + field.key + 'Description')
                          "
                          :data-test-id="`policies-icon-${field.key}Help`"
                          class="ml-1 align-middle icon-white"
                          style="font-size: 0.9em"
                        />
                      </span>
                      <span
                        class="max-session-value-exact"
                        style="font-size: 0.97rem"
                        :data-test-id="`policies-value-${field.key}`"
                      >
                        {{ maxSessionServicesInfo[0][field.key] }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </b-container>
  </div>
</template>

<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { privilegesId } from '@/store/modules/GlobalStore';
import RuntimeConfig from '@/utilities/RuntimeConfig';
import { mapGetters, mapState } from 'vuex';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconServices from '@carbon/icons-vue/es/settings/20';
import IconNetwork from '@carbon/icons-vue/es/network--3/20';
import IconMedia from '@carbon/icons-vue/es/video--filled/20';
import IconProtocol from '@carbon/icons-vue/es/network--2/20';
import IconConfig from '@carbon/icons-vue/es/settings--adjust/20';
import IconTimeout from '@carbon/icons-vue/es/time/20';
import IconSecurity from '@carbon/icons-vue/es/security/20';
import IconMaxsession from '@carbon/icons-vue/es/user--admin/20';
import IconSsdp from '@carbon/icons-vue/es/cloud/20'; // Use 'cloud' instead of 'cloud--services'
import IconSnmp from '@carbon/icons-vue/es/network--4/20'; // Import SNMP icon
import IconFips from '@carbon/icons-vue/es/security/20'; // Use 'security' instead of 'ibm--security'
import IconTerminal from '@carbon/icons-vue/es/terminal/20';
import { required } from 'vuelidate/lib/validators';

// The store uses 'NA' when the BMC doesn't report a value; a number input can't show it.
const toTimeoutInput = (value) =>
  value === 'NA' || value === null || value === undefined ? '' : value;

export default {
  name: 'Policies',
  components: {
    IconSave,
    IconServices,
    IconNetwork,
    IconMedia,
    IconProtocol,
    IconConfig,
    IconTimeout,
    IconSecurity,
    IconMaxsession,
    IconSsdp,
    IconSnmp,
    IconFips,
    IconTerminal,
  },
  mixins: [LoadingBarMixin, BVToastMixin, VuelidateMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      showHelp: false,
      policiesOverlay: false,
      savingKvmConfiguration: false,
      savingKvmConfigurationHost2: false,
      savingWebConfiguration: false,
      privilegesId,
      baudRate: '',
      sessionTimeOutOptions: [
        { value: 1800, text: this.$t('pagePolicies.options.30minutes') },
        { value: 3600, text: this.$t('pagePolicies.options.1hour') },
        { value: 7200, text: this.$t('pagePolicies.options.2hours') },
        { value: 14400, text: this.$t('pagePolicies.options.4hours') },
        { value: 28800, text: this.$t('pagePolicies.options.8hours') },
        { value: 86400, text: this.$t('pagePolicies.options.1day') },
      ],
      complexityOptions: [
        { value: 'Disabled', text: this.$t('pagePolicies.disabled') },
        { value: 'Low', text: this.$t('pagePolicies.low') },
        { value: 'Medium', text: this.$t('pagePolicies.medium') },
        { value: 'High', text: this.$t('pagePolicies.high') },
      ],
      passwordHistoryOptions: [
        { value: 0, text: 0 },
        { value: 1, text: 1 },
        { value: 2, text: 2 },
        { value: 3, text: 3 },
        { value: 4, text: 4 },
        { value: 5, text: 5 },
      ],
      baudRateOptions: [
        { value: '9600', text: '9600' },
        { value: '19200', text: '19200' },
        { value: '38400', text: '38400' },
        { value: '57600', text: '57600' },
        { value: '115200', text: '115200' },
      ],
      kvmSessionTimeOutValue: toTimeoutInput(
        this.$store.getters['policies/kvmSessionTimeout'],
      ),
      kvmSessionTimeOutValueHost2: toTimeoutInput(
        this.$store.getters['policies/kvmSessionTimeoutHost2'],
      ),
      webSessionTimeoutValue:
        this.$store.getters['policies/sessionTimeoutValue'],
      kvmPort: this.$store.getters['policies/kvmPortValue'],
      webPort: this.$store.getters['policies/webPortValue'],
      modifySSHPolicyDisabled:
        process.env.VUE_APP_MODIFY_SSH_POLICY_DISABLED === 'true',
      isSolEnabled: process.env.VUE_APP_ONETREE_SOL_ENABLED === 'true',
      isKVMEnabled: process.env.VUE_APP_ONETREE_KVM_ENABLED === 'true',
      isVmediaEnabled:
        process.env.VUE_APP_ONETREE_MEDIA_REDIRECT_ENABLED === 'true',
      DisplaySection: false,
      vmReconnectValues: {
        vmCount: '',
        vmInterval: '',
      },
      vmReconnectValuesHost2: {
        vmCount: '',
        vmInterval: '',
      },
      kvmPortHost2: this.$store.getters['policies/kvmPortValueHost2'] || '',
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isMultiHostEnabled() {
      // Use reactive Vuex store so template updates when dashboard data loads.
      // Fall back to RuntimeConfig for the pre-fetch window.
      const loaded = this.$store.getters['dashboard/isLoaded'];
      if (loaded) {
        return this.$store.getters['dashboard/isMultiHostEnabled'];
      }
      return RuntimeConfig.isMultiHostEnabled();
    },
    sshProtocolState: {
      get() {
        return this.$store.getters['policies/sshProtocolEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    ipmiProtocolState: {
      get() {
        return this.$store.getters['policies/ipmiProtocolEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    rtadState: {
      get() {
        if (this.$store.getters['policies/rtadEnabled'] === 'Enabled') {
          return true;
        } else {
          return false;
        }
      },
      set(newValue) {
        return newValue;
      },
    },
    vtpmState: {
      get() {
        if (this.$store.getters['policies/vtpmEnabled'] === 'Enabled') {
          return true;
        } else {
          return false;
        }
      },
      set(newValue) {
        return newValue;
      },
    },
    kvmState: {
      get() {
        return this.$store.getters['policies/kvmServiceEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    kvmStateHost2: {
      get() {
        const value = this.$store.getters['policies/kvmServiceEnabledHost2'];
        return value === null ? null : value;
      },
      set(newValue) {
        return newValue;
      },
    },
    vmcState: {
      get() {
        return this.$store.getters['policies/virtualMediaServiceEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    vmcStateHost2: {
      get() {
        const value =
          this.$store.getters['policies/virtualMediaServiceEnabledHost2'];
        return value === null ? null : value;
      },
      set(newValue) {
        return newValue;
      },
    },
    solState: {
      get() {
        return this.$store.getters['policies/solSshServiceEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    solStateHost2: {
      get() {
        const value = this.$store.getters['policies/solSshServiceEnabledHost2'];
        return value === null ? null : value;
      },
      set(newValue) {
        return newValue;
      },
    },
    ssdpState: {
      get() {
        return this.$store.getters['policies/ssdpProtocolEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    snmpState: {
      get() {
        return this.$store.getters['snmp/snmpProtocolEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    snmpv1State: {
      get() {
        return this.$store.getters['snmp/snmpv1Enabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    snmpv2cState: {
      get() {
        return this.$store.getters['snmp/snmpv2cEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    snmpv3State: {
      get() {
        return this.$store.getters['snmp/snmpv3Enabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    snmpTrapState: {
      get() {
        return this.$store.getters['snmp/snmpTrapStatus'];
      },
      set(newValue) {
        return newValue;
      },
    },
    openSslFipsState: {
      get() {
        return this.$store.getters['policies/sslFipsProtocolEnabled'];
      },
      set(newValue) {
        this.$store.commit('policies/setSslFipsProtocolEnabled', newValue);
      },
    },
    solSshPort: {
      get() {
        return this.$store.getters['policies/solSshPortValue'];
      },
      set(newValue) {
        this.$store.dispatch('policies/setSolSshPortUpdatedValue', newValue);
      },
    },
    complexityState: {
      get() {
        return this.$store.getters['policies/complexity'];
      },
      set(newValue) {
        this.$store.commit('policies/setComplexity', newValue);
      },
    },
    passwordHistoryState: {
      get() {
        return this.$store.getters['policies/passwordHistory'];
      },
      set(newValue) {
        this.$store.commit('policies/setPasswordHistory', newValue);
      },
    },
    baudRateState: {
      get() {
        const rate = this.$store.getters['policies/solBitRate'];
        return rate === null || rate === undefined ? null : String(rate);
      },
      set(newValue) {
        this.$store.commit('policies/setSolBitRate', newValue);
      },
    },
    ssdpPortValue() {
      return this.$store.getters['policies/ssdpPortValue'];
    },
    maxSessionServicesInfo() {
      return this.$store.getters['policies/maxSessions'];
    },
    maxSessionServicesField() {
      const info =
        this.maxSessionServicesInfo && this.maxSessionServicesInfo[0];
      if (!info) return [];
      const fieldMap = [
        process.env.VUE_APP_ONETREE_KVM_ENABLED === 'true'
          ? {
              key: 'kvmMaxSession',
              label: this.$t('pagePolicies.kvmMaxSession'),
            }
          : null,
        this.isMultiHostEnabled
          ? {
              key: 'kvmMaxSession1',
              label: this.$t('pagePolicies.kvm1MaxSession'),
            }
          : null,
        {
          key: 'redfishMaxSession',
          label: this.$t('pagePolicies.redfishMaxSession'),
        },
        process.env.VUE_APP_MODIFY_SSH_POLICY_DISABLED === 'true'
          ? null
          : {
              key: 'sshMaxSession',
              label: this.$t('pagePolicies.sshMaxSession'),
            },
        process.env.VUE_APP_ONETREE_MEDIA_REDIRECT_ENABLED === 'true'
          ? {
              key: 'vmMaxSession',
              label: this.$t('pagePolicies.vmMaxSession'),
            }
          : null,
        this.isMultiHostEnabled
          ? {
              key: 'vmMaxSession1',
              label: this.$t('pagePolicies.vmc1'),
            }
          : null,
        {
          key: 'webMaxSession',
          label: this.$t('pagePolicies.webMaxSession'),
        },
      ];
      return fieldMap
        .filter((field) => field !== null && info[field.key] !== undefined)
        .map(({ key, label }) => ({ key, label, class: 'text-center' }));
    },
    virtualMediaTabs() {
      const tabs = [
        {
          id: 'host1',
          title: this.$t('pagePolicies.vmc'),
          enabled: this.vmcState,
          values: this.vmReconnectValues,
          validationKey: 'vmReconnectValues',
        },
      ];
      if (this.isMultiHostEnabled) {
        tabs.push({
          id: 'host2',
          title: this.$t('pagePolicies.vmc1'),
          enabled: this.vmcStateHost2,
          values: this.vmReconnectValuesHost2,
          validationKey: 'vmReconnectValuesHost2',
        });
      }
      return tabs;
    },
    isMultiSolMode() {
      return this.$store.getters['policies/isMultiSolMode'];
    },
    multiSolSshList() {
      return this.$store.getters['policies/multiSolSshList'] || [];
    },
    isMultiSolModeHost2() {
      return this.$store.getters['policies/isMultiSolModeHost2'];
    },
    multiSolSshListHost2() {
      return this.$store.getters['policies/multiSolSshListHost2'] || [];
    },
    multiSolConsoleTabs() {
      const tabs = [
        {
          id: 'sol',
          title: this.$t('pagePolicies.solBitRateTab'),
          services: this.multiSolSshList,
        },
      ];
      if (this.isMultiHostEnabled) {
        tabs.push({
          id: 'sol1',
          title: this.$t('pagePolicies.sol1BitRateTab'),
          services: this.multiSolSshListHost2,
        });
      }
      return tabs;
    },
    solSshPortHost2: {
      get() {
        return this.$store.getters['policies/solSshPortValueHost2'];
      },
      set(newValue) {
        this.$store.commit('policies/setSolBitRate', newValue);
      },
    },
    baudRate1State: {
      get() {
        const rate = this.$store.getters['policies/sol1BitRate'];
        return rate === null || rate === undefined ? null : String(rate);
      },
      set(newValue) {
        this.$store.commit('policies/setSol1BitRate', newValue);
      },
    },
    ...mapState('policies', [
      'kvmSessionTimeout',
      'kvmSessionTimeoutHost2',
      'kvmPortValue',
      'webPortValue',
      'sessionTimeoutValue',
      'vmReconnectData',
      'vmReconnectDataHost2',
    ]),
  },
  watch: {
    kvmSessionTimeout: function (value) {
      this.kvmSessionTimeOutValue = toTimeoutInput(value);
    },
    kvmSessionTimeoutHost2: function (value) {
      this.kvmSessionTimeOutValueHost2 = toTimeoutInput(value);
    },
    kvmPortValue: function (value) {
      this.kvmPort = value;
    },
    kvmPortValueHost2: function (value) {
      this.kvmPortHost2 = value;
    },
    webPortValue: function (value) {
      this.webPort = value;
    },
    sessionTimeoutValue: function (value) {
      this.webSessionTimeoutValue = value;
    },
    vmReconnectData: function (value) {
      this.vmReconnectValues.vmCount = value.RetryCount;
      this.vmReconnectValues.vmInterval = value.RetryInterval;
    },
    vmReconnectDataHost2: function (value) {
      this.vmReconnectValuesHost2.vmCount = value.RetryCount;
      this.vmReconnectValuesHost2.vmInterval = value.RetryInterval;
    },
  },
  async created() {
    this.startLoader();
    // Ensure dashboard data (and thus RuntimeConfig) is resolved before
    // dispatching actions that branch on isMultiHostEnabled.
    await this.$store.dispatch('dashboard/fetchDashboardData');
    Promise.all([
      // this.$store.dispatch('policies/getBiosStatus'),
      this.$store.dispatch('policies/getNetworkProtocolStatus'),
      this.$store.dispatch('policies/getSessionTimeout'),
      this.$store.dispatch('policies/getKvmServiceStatus'),
      this.$store.dispatch('policies/getAccountService'),
      this.$store.dispatch('policies/getSslFipsStatus'),
      this.$store.dispatch('snmp/getSNMPProtocolStatus'),
      process.env.VUE_APP_ONETREE_SOL_ENABLED === 'true'
        ? this.$store.dispatch('policies/getSolBitRateData')
        : Promise.resolve(),
      process.env.VUE_APP_ONETREE_MEDIA_REDIRECT_ENABLED === 'true'
        ? this.$store.dispatch('policies/getVMReconnect')
        : Promise.resolve(),
      this.isMultiHostEnabled
        ? this.$store.dispatch('policies/getSol1BitRateData')
        : Promise.resolve(),
    ]).finally(() => this.endLoader());
  },
  validations() {
    return {
      kvmSessionTimeOutValue: {
        required,
        pattern: function (pw) {
          return this.webKvmSessionTimeoutValidation(pw);
        },
      },
      kvmSessionTimeOutValueHost2: {
        required,
        pattern: function (pw) {
          return this.webKvmSessionTimeoutValidation(pw);
        },
      },
      webSessionTimeoutValue: {
        required,
        pattern: function (pw) {
          return this.webKvmSessionTimeoutValidation(pw);
        },
      },
      kvmPort: {
        required,
        pattern: function (pw) {
          return this.kvmPortValueValidation(pw);
        },
      },
      kvmPortHost2: {
        required,
        pattern: function (pw) {
          return this.kvmPortValueValidation(pw);
        },
      },
      webPort: {
        required,
        pattern: function (pw) {
          return this.webPortValueValidation(pw);
        },
      },
      solSshPort: {
        required,
        pattern: function (pw) {
          return this.solSshValueValidation(pw);
        },
      },
      solSshPortHost2: {
        required,
        pattern: function (pw) {
          return this.solSshValueValidation(pw);
        },
      },
      vmReconnectValues: {
        vmInterval: {
          required,
          pattern: function (pw) {
            return this.vmRetryIntervalValidation(pw);
          },
        },
        vmCount: {
          required,
          pattern: function (pw) {
            return this.vmRetryCountValidation(pw);
          },
        },
      },
      vmReconnectValuesHost2: {
        vmInterval: {
          required,
          pattern: function (pw) {
            return this.vmRetryIntervalValidation(pw);
          },
        },
        vmCount: {
          required,
          pattern: function (pw) {
            return this.vmRetryCountValidation(pw);
          },
        },
      },
    };
  },
  methods: {
    changeIpmiProtocolState(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveIpmiProtocolState', state)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeSshProtocolState(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveSshProtocolState', state)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeRtadState(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveRtadState', state ? 'Enabled' : 'Disabled')
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeVtpmState(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveVtpmState', state ? 'Enabled' : 'Disabled')
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeKmvState(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveKvmState', state ? true : false)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeKmvStateHost2(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveKvmStateHost2', state ? true : false)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeVmcState(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveVmcState', state ? true : false)
        .then((message) => {
          if (!state) {
            if (this.$store.state.virtualMedia.vmStarted > 0) {
              this.$root.$emit('stop-vmedia');
            }
            this.endLoader();
          } else {
            setTimeout(() => {
              this.$store
                .dispatch('policies/getVMReconnect')
                .catch(() => this.endLoader())
                .finally(() => this.endLoader());
            }, 20000); // wait for the Virtual media service configuration success
          }
          this.successToast(message);
        })
        .catch(({ message }) => {
          this.errorToast(message);
          this.endLoader();
        });
    },
    changeVmcStateHost2(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveVmcStateHost2', state ? true : false)
        .then((message) => {
          if (!state) {
            if (this.$store.state.virtualMediaHost01.vmStarted > 0) {
              this.$root.$emit('stop-vmedia-host1');
            }
            this.endLoader();
          } else {
            setTimeout(() => {
              this.$store
                .dispatch('policies/getVMReconnect')
                .catch(() => this.endLoader())
                .finally(() => this.endLoader());
            }, 20000);
          }
          this.successToast(message);
        })
        .catch(({ message }) => {
          this.errorToast(message);
          this.endLoader();
        });
    },
    changeSOLState(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveSOLSshState', state ? true : false)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeSOLStateHost2(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveSOLSshStateHost2', state ? true : false)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeMultiSOLState(solId, enabled) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveMultiSOLSshState', { solId, enabled })
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeMultiSOLStateHost2(solId, enabled) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveMultiSOLSshStateHost2', { solId, enabled })
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeSSDPLState(state) {
      this.startLoader();
      this.$store
        .dispatch('policies/saveSSDPProtocolState', state ? true : false)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    saveSolSshPortValue() {
      this.$v.solSshPort.$touch();
      if (this.$v.solSshPort.$invalid) return;
      this.startLoader();
      this.$store
        .dispatch('policies/saveSolSshPortState', parseInt(this.solSshPort))
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    saveSolSshPortValueHost2() {
      this.$v.solSshPortHost2.$touch();
      if (this.$v.solSshPortHost2.$invalid) return;
      this.startLoader();
      this.$store
        .dispatch(
          'policies/saveSolSshPortStateHost2',
          parseInt(this.solSshPortHost2),
        )
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeComplexity() {
      this.startLoader();
      this.$store
        .dispatch('policies/saveComplexity', this.complexityState)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changePasswordHistory() {
      this.startLoader();
      this.$store
        .dispatch(
          'policies/savePasswordHistory',
          parseInt(this.passwordHistoryState),
        )
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeSNMPState(state) {
      this.startLoader();
      this.$store
        .dispatch('snmp/saveSnmpProtocolState', state ? true : false)
        .then((message) => {
          this.successToast(message);
          this.$store.dispatch('snmp/getSNMPProtocolStatus');
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    changeSNMPv1State(state) {
      const snmpversion = {};
      snmpversion.versionType = 1;
      snmpversion.snmpVersionEnabled = state ? true : false;
      this.startLoader();
      this.$store
        .dispatch('snmp/saveSnmpVersionState', snmpversion)
        .then((message) => this.successToast(message + ': SNMPv1.'))
        .catch(({ message }) => this.errorToast(message + ': SNMPv1.'))
        .finally(() => this.endLoader());
    },
    changeSNMPv2cState(state) {
      const snmpversion = {};
      snmpversion.versionType = 2;
      snmpversion.snmpVersionEnabled = state ? true : false;
      this.startLoader();
      this.$store
        .dispatch('snmp/saveSnmpVersionState', snmpversion)
        .then((message) => this.successToast(message + ': SNMPv2c.'))
        .catch(({ message }) => this.errorToast(message + ': SNMPv2c.'))
        .finally(() => this.endLoader());
    },
    changeSNMPv3State(state) {
      const snmpversion = {};
      snmpversion.versionType = 3;
      snmpversion.snmpVersionEnabled = state ? true : false;
      this.startLoader();
      this.$store
        .dispatch('snmp/saveSnmpVersionState', snmpversion)
        .then((message) => this.successToast(message + ': SNMPv3.'))
        .catch(({ message }) => this.errorToast(message + ': SNMPv3.'))
        .finally(() => this.endLoader());
    },
    changeSNMPTrapState(state) {
      this.$store
        .dispatch('snmp/saveSnmpTrapStatus', state ? true : false)
        .then((message) => this.successToast(message + ': SNMP Trap.'))
        .catch(({ message }) => this.errorToast(message + ': SNMP Trap.'));
    },
    changeOpenSslFipsState(state) {
      this.$bvModal
        .msgBoxConfirm(this.$tc('pagePolicies.toast.openSSLFIPSConfirmation'), {
          title: this.$tc('pagePolicies.modal.confirmTitle'),
          okTitle: this.$t('global.action.ok'),
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'ok',
        })
        .then((confirmed) => {
          if (confirmed) {
            console.log('confirmed');
            this.$store.commit(
              'policies/setSslFipsProtocolEnabled',
              state ? true : false,
            );
            this.startLoader();
            this.$store
              .dispatch(
                'policies/saveSslFipsProtocolState',
                state ? true : false,
              )
              .then((message) => {
                this.successToast(message);
                this.$bvModal
                  .msgBoxOk(this.$tc('pagePolicies.modal.informationMessage'), {
                    title: this.$tc('global.action.success'),
                  })
                  .then((addConfirmed) => {
                    if (addConfirmed) {
                      this.policiesOverlay = true;
                    }
                  });
              })
              .catch(({ message }) => this.errorToast(message))
              .finally(() => this.endLoader());
          } else {
            this.$store.commit('policies/setSslFipsProtocolEnabled', !state);
          }
        });
    },
    saveKVMSessionTimeoutValueHost2() {
      this.$v.kvmSessionTimeOutValueHost2.$touch();
      if (this.$v.kvmSessionTimeOutValueHost2.$invalid) return;
      this.$store
        .dispatch(
          'policies/saveKVMSessionTimeoutHost2',
          parseInt(this.kvmSessionTimeOutValueHost2),
        )
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message));
    },
    async saveKvmConfiguration(host) {
      const isHost2 = host === 'host2';
      const savingField = isHost2
        ? 'savingKvmConfigurationHost2'
        : 'savingKvmConfiguration';
      const portField = isHost2 ? 'kvmPortHost2' : 'kvmPort';
      const timeoutField = isHost2
        ? 'kvmSessionTimeOutValueHost2'
        : 'kvmSessionTimeOutValue';
      if (this[savingField]) return;
      this.$v[portField].$touch();
      if (this.isKVMEnabled) this.$v[timeoutField].$touch();
      if (
        this.$v[portField].$invalid ||
        (this.isKVMEnabled && this.$v[timeoutField].$invalid)
      ) {
        return;
      }
      const configuration = { port: Number(this[portField]) };
      if (this.isKVMEnabled) {
        configuration.timeout = Number(this[timeoutField]);
      }
      this[savingField] = true;
      try {
        const currentPort = isHost2
          ? this.kvmPortValueHost2
          : this.kvmPortValue;
        if (configuration.port !== Number(currentPort)) {
          const confirmed = await this.$bvModal.msgBoxConfirm(
            this.$tc(
              isHost2
                ? 'pagePolicies.modal.kvm1PortConfirmation'
                : 'pagePolicies.modal.kvmPortConfirmation',
            ),
            {
              title: this.$tc(
                isHost2
                  ? 'pagePolicies.modal.kvm1ortTitle'
                  : 'pagePolicies.modal.kvmPortTitle',
              ),
              okTitle: this.$tc('global.action.ok'),
              cancelTitle: this.$t('global.action.cancel'),
              autoFocusButton: 'ok',
            },
          );
          if (!confirmed) return;
        }
        this.startLoader();
        const message = await this.$store.dispatch(
          isHost2
            ? 'policies/saveKvmConfigurationHost2'
            : 'policies/saveKvmConfiguration',
          configuration,
        );
        this.successToast(message);
      } catch ({ message }) {
        this.errorToast(message);
      } finally {
        this.endLoader();
        this[savingField] = false;
      }
    },
    saveKVMPortValueHost2() {
      this.$v.kvmPortHost2.$touch();
      if (this.$v.kvmPortHost2.$invalid) return;
      this.$bvModal
        .msgBoxConfirm(this.$tc('pagePolicies.modal.kvm1PortConfirmation'), {
          title: this.$tc('pagePolicies.modal.kvm1ortTitle'),
          okTitle: this.$tc('global.action.ok'),
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'ok',
        })
        .then((confirmation) => {
          if (confirmation) {
            this.startLoader();
            this.$store
              .dispatch(
                'policies/saveKVMPortValueHost2',
                parseInt(this.kvmPortHost2),
              )
              .then((message) => this.successToast(message))
              .catch(({ message }) => this.errorToast(message))
              .finally(() => this.endLoader());
          }
        });
    },
    async saveWebConfiguration() {
      if (this.savingWebConfiguration) return;
      const hasPort = this.webPort !== undefined;
      if (hasPort) this.$v.webPort.$touch();
      this.$v.webSessionTimeoutValue.$touch();
      if (
        (hasPort && this.$v.webPort.$invalid) ||
        this.$v.webSessionTimeoutValue.$invalid
      ) {
        return;
      }
      const configuration = { timeout: Number(this.webSessionTimeoutValue) };
      if (hasPort) configuration.port = Number(this.webPort);
      const portChanged =
        hasPort && configuration.port !== Number(this.webPortValue);
      this.savingWebConfiguration = true;
      try {
        if (portChanged) {
          const confirmed = await this.$bvModal.msgBoxConfirm(
            this.$tc('pagePolicies.modal.webPortConfirmation'),
            {
              title: this.$tc('pagePolicies.modal.webPortTitle'),
              okTitle: this.$tc('global.action.ok'),
              cancelTitle: this.$t('global.action.cancel'),
              autoFocusButton: 'ok',
            },
          );
          if (!confirmed) return;
        }
        this.startLoader();
        const message = await this.$store.dispatch(
          'policies/saveWebConfiguration',
          configuration,
        );
        this.successToast(message);
        if (portChanged) await this.$store.dispatch('authentication/logout');
      } catch ({ message }) {
        this.errorToast(message);
      } finally {
        this.endLoader();
        this.savingWebConfiguration = false;
      }
    },
    saveBaudRateValue() {
      if (!this.baudRateState) return;
      this.startLoader();
      this.$store
        .dispatch('policies/saveSolBitRateValue', this.baudRateState)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    saveVMReconnectValues() {
      this.$v.vmReconnectValues.$touch();
      if (this.$v.vmReconnectValues.$invalid) {
        return;
      }
      this.startLoader();
      this.$store
        .dispatch('policies/saveVMReconnectValue', this.vmReconnectValues)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    saveVMReconnectValuesHost2() {
      this.$v.vmReconnectValuesHost2.$touch();
      if (this.$v.vmReconnectValuesHost2.$invalid) return;
      this.startLoader();
      this.$store
        .dispatch(
          'policies/saveVMReconnectValueHost2',
          this.vmReconnectValuesHost2,
        )
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    saveBaudRate1Value() {
      if (!this.baudRate1State) return;
      this.startLoader();
      this.$store
        .dispatch('policies/saveSol1BitRateValue', this.baudRate1State)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    webKvmSessionTimeoutValidation(val) {
      if (
        !/^(3[0-9]|[4-9][0-9]|[1-9][0-9]{2}|[1-9][0-9]{3}|[1-7][0-9]{4}|8[0-5][0-9]{3}|86[0-3][0-9]{2}|86400)$/.test(
          val,
        )
      ) {
        return false;
      }
      return true;
    },
    kvmPortValueValidation(val) {
      if (
        !/^([1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])$/.test(
          val,
        )
      ) {
        return false;
      }
      return true;
    },
    webPortValueValidation(val) {
      if (
        !/^([1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])$/.test(
          val,
        )
      ) {
        return false;
      }
      return true;
    },
    solSshValueValidation(val) {
      if (
        !/^([1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])$/.test(
          val,
        )
      ) {
        return false;
      }
      return true;
    },
    vmRetryIntervalValidation(val) {
      return this.validateRange(val, 15, 30);
    },
    vmRetryCountValidation(val) {
      return this.validateRange(val, 3, 6);
    },
    digitsOnly(value) {
      return String(value ?? '').replace(/\D/g, '');
    },
  },
};
</script>

<style lang="scss" src="./Policies.scss" scoped />
