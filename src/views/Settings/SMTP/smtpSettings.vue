<template>
  <b-container fluid="xl">
    <!-- SMTP Header -->
    <div class="smtp-header" data-test-id="smtpSettings-container-header">
      <div class="smtp-title">
        <h1 data-test-id="smtpSettings-title-page">
          {{ $t('appPageTitle.smtpSettings') }}
        </h1>
        <b-icon-question-circle
          v-b-tooltip.click
          data-test-id="smtpSettings-icon-helpToggle"
          :title="$t('pageSmtp.helpToggle')"
          class="help-toggle-icon ml-2"
          font-scale="1"
          @click.stop="showHelp = !showHelp"
        />
      </div>
      <p class="smtp-subtitle" data-test-id="smtpSettings-text-pageDescription">
        {{ $t('pageSmtp.pageDescription') }}
      </p>
    </div>
    <div
      class="smtp-settings-container"
      data-test-id="smtpSettings-container-settings"
    >
      <div v-if="!LicenseState(licenseName)" class="smtp-alert">
        <b-alert
          show
          variant="warning"
          data-test-id="smtpSettings-alert-licenseExpired"
        >
          {{ $t('license.licenseExpired') }}
          <a
            href="#/settings/license"
            data-test-id="smtpSettings-link-licensePage"
          >
            {{ $t('license.licensePageLink') }}
          </a>
        </b-alert>
      </div>
      <div v-else>
        <license-expiry-alert :license-name="licenseName" />
        <b-form
          novalidate
          data-test-id="smtpSettings-container-form"
          @submit.prevent="handleSubmit"
        >
          <!-- Primary Configuration Card -->
          <div class="smtp-card" data-test-id="smtpSettings-card-primary">
            <div
              class="smtp-card-header"
              data-test-id="smtpSettings-header-primary"
            >
              <span
                class="smtp-card-title"
                data-test-id="smtpSettings-title-primary"
              >
                <icon-settings />
                {{ $t('pageSmtp.primaryFormGroupLabel') }}
              </span>
              <b-form-checkbox
                id="enable-primary-configuration"
                v-model="primary.enableConfiguration"
                data-test-id="primary-input-enableConfiguration"
                switch
                class="smtp-switch"
                @change="enablePrimaryConfiguration"
              >
                <span
                  v-if="primary.enableConfiguration"
                  data-test-id="smtpSettings-text-primaryConfigurationEnabled"
                >
                  {{ $t('global.status.enabled') }}
                </span>
                <span
                  v-else
                  data-test-id="smtpSettings-text-primaryConfigurationDisabled"
                >
                  {{ $t('global.status.disabled') }}
                </span>
              </b-form-checkbox>
            </div>

            <div v-if="primary.enableConfiguration">
              <!-- Authentication Configuration Section -->
              <div
                class="smtp-section"
                data-test-id="smtpSettings-section-primaryAuthentication"
              >
                <div
                  class="smtp-card-header"
                  data-test-id="smtpSettings-header-primaryAuthentication"
                >
                  <span
                    class="smtp-card-title"
                    data-test-id="smtpSettings-title-primaryAuthentication"
                  >
                    <icon-user />
                    {{ $t('pageSmtp.authentication') }}
                  </span>
                  <b-form-checkbox
                    id="primary-authentication-enable"
                    v-model="primary.authentication"
                    data-test-id="primary-enable-authentication"
                    switch
                    class="smtp-switch"
                    @change="primaryAuthChange($event)"
                  >
                    <span
                      v-if="primary.authentication"
                      data-test-id="smtpSettings-text-primaryAuthenticationEnabled"
                    >
                      {{ $t('global.status.enabled') }}
                    </span>
                    <span
                      v-else
                      data-test-id="smtpSettings-text-primaryAuthenticationDisabled"
                    >
                      {{ $t('global.status.disabled') }}
                    </span>
                  </b-form-checkbox>
                </div>
                <div class="smtp-row"></div>
                <div v-if="primary.authentication" class="smtp-row">
                  <div class="smtp-col">
                    <label
                      for="primary-user-name"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primaryUsername"
                    >
                      {{ $t('pageSmtp.username') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-primaryUsernameHelp"
                        :title="$t('pageSmtp.usernameHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="primary-user-name">
                      <b-form-input
                        id="primary-user-name"
                        v-model="primary.username"
                        data-test-id="smtp-primary-user-name"
                        :disabled="!primary.enableConfiguration"
                        :state="getValidationState($v.primary.username)"
                        @input="$v.primary.username.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-primaryUsernameInvalid"
                      >
                        <template v-if="!$v.primary.username.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template
                          v-if="
                            $v.primary.username.required &&
                            !$v.primary.username.pattern
                          "
                        >
                          {{ $t('global.form.invalidFormat') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="primary-password"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primaryPassword"
                    >
                      {{ $t('pageSmtp.password') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-primaryPasswordHelp"
                        :title="$t('pageSmtp.passwordHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="primary-password">
                      <input-password-toggle
                        data-test-id="smtpSettings-container-primaryPasswordToggle"
                      >
                        <b-form-input
                          id="primary-password"
                          v-model="primary.password"
                          data-test-id="smtp-primary-password"
                          type="password"
                          :disabled="!primary.enableConfiguration"
                          :state="getValidationState($v.primary.password)"
                          @input="$v.primary.password.$touch()"
                        />
                        <b-form-invalid-feedback
                          role="alert"
                          data-test-id="smtpSettings-text-primaryPasswordInvalid"
                        >
                          <template v-if="!$v.primary.password.required">
                            {{ $t('global.form.fieldRequired') }}
                          </template>
                          <template
                            v-if="
                              $v.primary.password.required &&
                              !$v.primary.password.pattern
                            "
                          >
                            {{ $t('global.form.invalidFormat') }}
                          </template>
                        </b-form-invalid-feedback>
                      </input-password-toggle>
                    </b-form-group>
                  </div>
                </div>
              </div>

              <!-- Server Configuration Section -->
              <div
                class="smtp-section"
                data-test-id="smtpSettings-section-primaryServerConfiguration"
              >
                <div
                  class="smtp-card-header"
                  data-test-id="smtpSettings-header-primaryServerConfiguration"
                >
                  <span
                    class="smtp-card-title"
                    data-test-id="smtpSettings-title-primaryServerConfiguration"
                  >
                    <icon-server />
                    {{ $t('pageSmtp.serverConfiguration') }}
                  </span>
                </div>
                <div class="smtp-row"></div>
                <div class="smtp-row">
                  <div class="smtp-col">
                    <label
                      for="primary-server-address"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primaryServerAddress"
                    >
                      {{ $t('pageSmtp.labelServerAddress') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-primaryServerAddressHelp"
                        :title="$t('pageSmtp.serverAddressHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="primary-server-address">
                      <b-form-input
                        id="primary-server-address"
                        v-model="primary.serverAddress"
                        data-test-id="smtp-input-serverAddress"
                        :disabled="!primary.enableConfiguration"
                        :state="getValidationState($v.primary.serverAddress)"
                        @input="$v.primary.serverAddress.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-primaryServerAddressInvalid"
                      >
                        <template v-if="!$v.primary.serverAddress.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template
                          v-if="
                            $v.primary.serverAddress.required &&
                            !$v.primary.serverAddress.pattern
                          "
                        >
                          {{ $t('global.form.invalidFormat') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="port"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primaryPort"
                    >
                      {{ $t('pageSmtp.labelPort') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-primaryPortHelp"
                        :title="$t('pageSmtp.portHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="port">
                      <b-form-input
                        id="primary-port"
                        v-model="primary.port"
                        data-test-id="smtpSettings-input-port"
                        :disabled="!primary.enableConfiguration"
                        :state="getValidationState($v.primary.port)"
                        @input="$v.primary.port.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-primaryPortInvalid"
                      >
                        <template v-if="!$v.primary.port.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template
                          v-if="
                            $v.primary.port.required && !$v.primary.port.pattern
                          "
                        >
                          {{ $t('pageSmtp.PortRangeRequired') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="smtp-sender-email-address"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primarySenderEmailAddress"
                    >
                      {{ $t('pageSmtp.labelSenderEmailAddress') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-primarySenderEmailAddressHelp"
                        :title="$t('pageSmtp.senderEmailAddressHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="smtp-sender-email-address">
                      <b-form-input
                        id="primary-smtp-sender-email-address"
                        v-model="primary.senderEmailAddress"
                        data-test-id="smtp-input-senderEmailAddress"
                        :disabled="!primary.enableConfiguration"
                        :state="
                          getValidationState($v.primary.senderEmailAddress)
                        "
                        @input="$v.primary.senderEmailAddress.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-primarySenderEmailAddressInvalid"
                      >
                        <template
                          v-if="!$v.primary.senderEmailAddress.required"
                        >
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template v-if="!$v.primary.senderEmailAddress.email">
                          {{ $t('global.form.invalidFormat') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                </div>
              </div>

              <!-- TLS Configuration Section -->
              <div
                class="smtp-section"
                data-test-id="smtpSettings-section-primaryTls"
              >
                <div
                  class="smtp-card-header"
                  data-test-id="smtpSettings-header-primaryTls"
                >
                  <span
                    class="smtp-card-title"
                    data-test-id="smtpSettings-title-primaryTls"
                  >
                    <icon-security />
                    {{ $t('pageSmtp.tlsEnable') }}
                  </span>
                  <b-form-checkbox
                    id="primary-tls-enable"
                    v-model="primary.tlsEnable"
                    :disabled="!primary.enableConfiguration"
                    data-test-id="enable-tls"
                    switch
                    class="smtp-switch"
                  >
                    <span
                      v-if="primary.tlsEnable"
                      data-test-id="smtpSettings-text-primaryTlsEnabled"
                    >
                      {{ $t('global.status.enabled') }}
                    </span>
                    <span
                      v-else
                      data-test-id="smtpSettings-text-primaryTlsDisabled"
                    >
                      {{ $t('global.status.disabled') }}
                    </span>
                  </b-form-checkbox>
                </div>
                <div class="smtp-row"></div>
                <div v-if="primary.tlsEnable" class="smtp-row">
                  <div class="smtp-col">
                    <label
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primaryOAuthEnable"
                    >
                      {{ $t('pageSmtp.oAuthEnable') }}
                    </label>
                    <b-form-group label-for="primary-oauth-enable">
                      <b-form-checkbox
                        id="primary-oauth-enable"
                        v-model="primary.oAuthEnable"
                        :disabled="!primary.enableConfiguration"
                        data-test-id="enable-oauth"
                        switch
                      >
                        <span
                          v-if="primary.oAuthEnable"
                          data-test-id="smtpSettings-text-primaryOAuthEnabled"
                        >
                          {{ $t('global.status.enabled') }}
                        </span>
                        <span
                          v-else
                          data-test-id="smtpSettings-text-primaryOAuthDisabled"
                        >
                          {{ $t('global.status.disabled') }}
                        </span>
                      </b-form-checkbox>
                    </b-form-group>
                  </div>
                  <div v-if="primary.oAuthEnable" class="smtp-col">
                    <label
                      for="primary-oauth-access-token"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primaryOAuthAccessToken"
                    >
                      {{ $t('pageSmtp.oAuthAccessToken') }}
                    </label>
                    <b-form-group label-for="primary-oauth-access-token">
                      <b-form-input
                        id="primary-oauth-access-token"
                        v-model="primary.accessToken"
                        :disabled="!primary.enableConfiguration"
                        :state="getValidationState($v.primary.accessToken)"
                        data-test-id="input-access-token"
                        @input="$v.primary.accessToken.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-primaryAccessTokenInvalid"
                      >
                        <template v-if="!$v.primary.accessToken.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                </div>
                <div class="smtp-row"></div>
                <div
                  v-if="primary.tlsEnable && !primary.oAuthEnable"
                  class="smtp-row"
                >
                  <div class="smtp-col">
                    <label
                      for="primary-certificate-cacertPEM"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primaryCacertPEM"
                    >
                      {{ $t('pageSmtp.cacertPEM') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-primaryCacertPEMHelp"
                        :title="$t('pageSmtp.cacertPEMHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-file
                      id="primary-certificate-cacertPEM"
                      v-model="primary.cacertPEM"
                      data-test-id="smtpSettings-file-primaryCertificateCacertPEM"
                      accept=".pem"
                      :disabled="isButtonDisable"
                      :state="getValidationState($v.primary.cacertPEM)"
                      :placeholder="$t('pageSmtp.chooseFile')"
                      browse-class="custom-browse-btn"
                      @input="onFileUpload($event, 'CACERT', 'primary')"
                    />
                    <div
                      v-if="primaryCacertModifiedDate"
                      class="text-muted mt-1"
                      data-test-id="smtpSettings-text-primaryCacertModifiedDate"
                    >
                      Last Modified Date: {{ primaryCacertModifiedDate }}
                    </div>
                    <b-form-invalid-feedback
                      role="alert"
                      data-test-id="smtpSettings-text-primaryCacertPEMInvalid"
                    >
                      {{ $t('global.form.required') }}
                    </b-form-invalid-feedback>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="primary-certificate-serverCRT"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primaryServerCRT"
                    >
                      {{ $t('pageSmtp.serverCRT') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-primaryServerCRTHelp"
                        :title="$t('pageSmtp.serverCRTHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-file
                      id="primary-certificate-serverCRT"
                      v-model="primary.serverCRT"
                      data-test-id="smtpSettings-file-primaryCertificateServerCRT"
                      accept=".pem"
                      :disabled="isButtonDisable"
                      :state="getValidationState($v.primary.serverCRT)"
                      :placeholder="$t('pageSmtp.chooseFile')"
                      browse-class="custom-browse-btn"
                      @input="onFileUpload($event, 'ServerCRT', 'primary')"
                    />
                    <div
                      v-if="primaryServerCRTModifiedDate"
                      class="text-muted mt-1"
                      data-test-id="smtpSettings-text-primaryServerCRTModifiedDate"
                    >
                      Last Modified Date: {{ primaryServerCRTModifiedDate }}
                    </div>
                    <b-form-invalid-feedback
                      role="alert"
                      data-test-id="smtpSettings-text-primaryServerCRTInvalid"
                    >
                      {{ $t('global.form.required') }}
                    </b-form-invalid-feedback>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="primary-certificate-serverKey"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-primaryServerKey"
                    >
                      {{ $t('pageSmtp.serverKey') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-primaryServerKeyHelp"
                        :title="$t('pageSmtp.serverKeyHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-file
                      id="primary-certificate-serverKey"
                      v-model="primary.serverKey"
                      data-test-id="smtpSettings-file-primaryCertificateServerKey"
                      accept=".pem"
                      :disabled="isButtonDisable"
                      :state="getValidationState($v.primary.serverKey)"
                      :placeholder="$t('pageSmtp.chooseFile')"
                      browse-class="custom-browse-btn"
                      @input="onFileUpload($event, 'ServerKey', 'primary')"
                    />
                    <div
                      v-if="primaryServerKeyModifiedDate"
                      class="text-muted mt-1"
                      data-test-id="smtpSettings-text-primaryServerKeyModifiedDate"
                    >
                      Last Modified Date: {{ primaryServerKeyModifiedDate }}
                    </div>
                    <b-form-invalid-feedback
                      role="alert"
                      data-test-id="smtpSettings-text-primaryServerKeyInvalid"
                    >
                      {{ $t('global.form.required') }}
                    </b-form-invalid-feedback>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Secondary Configuration Card -->
          <div class="smtp-card" data-test-id="smtpSettings-card-secondary">
            <div
              class="smtp-card-header"
              data-test-id="smtpSettings-header-secondary"
            >
              <span
                class="smtp-card-title"
                data-test-id="smtpSettings-title-secondary"
              >
                <icon-settings />
                {{ $t('pageSmtp.secondaryFormGroupLabel') }}
              </span>
              <b-form-checkbox
                id="enable-secondary-configuration"
                v-model="secondary.enableConfiguration"
                data-test-id="secondary-input-enableConfiguration"
                switch
                class="smtp-switch"
                @change="enableSecondaryConfiguration"
              >
                <span
                  v-if="secondary.enableConfiguration"
                  data-test-id="smtpSettings-text-secondaryConfigurationEnabled"
                >
                  {{ $t('global.status.enabled') }}
                </span>
                <span
                  v-else
                  data-test-id="smtpSettings-text-secondaryConfigurationDisabled"
                >
                  {{ $t('global.status.disabled') }}
                </span>
              </b-form-checkbox>
            </div>

            <div v-if="secondary.enableConfiguration">
              <!-- Authentication Configuration Section -->
              <div
                class="smtp-section"
                data-test-id="smtpSettings-section-secondaryAuthentication"
              >
                <div
                  class="smtp-card-header"
                  data-test-id="smtpSettings-header-secondaryAuthentication"
                >
                  <span
                    class="smtp-card-title"
                    data-test-id="smtpSettings-title-secondaryAuthentication"
                  >
                    <icon-user />
                    {{ $t('pageSmtp.authentication') }}
                  </span>
                  <b-form-checkbox
                    id="secondary-authentication-enable"
                    v-model="secondary.authentication"
                    data-test-id="secondary-enable-authentication"
                    switch
                    class="smtp-switch"
                    @change="secondaryAuthChange"
                  >
                    <span
                      v-if="secondary.authentication"
                      data-test-id="smtpSettings-text-secondaryAuthenticationEnabled"
                    >
                      {{ $t('global.status.enabled') }}
                    </span>
                    <span
                      v-else
                      data-test-id="smtpSettings-text-secondaryAuthenticationDisabled"
                    >
                      {{ $t('global.status.disabled') }}
                    </span>
                  </b-form-checkbox>
                </div>
                <div class="smtp-row"></div>
                <div v-if="secondary.authentication" class="smtp-row">
                  <div class="smtp-col">
                    <label
                      for="secondary-user-name"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondaryUsername"
                    >
                      {{ $t('pageSmtp.username') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-secondaryUsernameHelp"
                        :title="$t('pageSmtp.usernameHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="secondary-user-name">
                      <b-form-input
                        id="secondary-user-name"
                        v-model="secondary.username"
                        data-test-id="smtp-secondary-user-name"
                        :disabled="!secondary.enableConfiguration"
                        :state="getValidationState($v.secondary.username)"
                        @input="$v.secondary.username.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-secondaryUsernameInvalid"
                      >
                        <template v-if="!$v.secondary.username.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template
                          v-if="
                            $v.secondary.username.required &&
                            !$v.secondary.username.pattern
                          "
                        >
                          {{ $t('global.form.invalidFormat') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="secondary-password"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondaryPassword"
                    >
                      {{ $t('pageSmtp.password') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-secondaryPasswordHelp"
                        :title="$t('pageSmtp.passwordHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="secondary-password">
                      <input-password-toggle
                        data-test-id="smtpSettings-container-secondaryPasswordToggle"
                      >
                        <b-form-input
                          id="secondary-password"
                          v-model="secondary.password"
                          data-test-id="smtp-secondary-password"
                          type="password"
                          :disabled="!secondary.enableConfiguration"
                          :state="getValidationState($v.secondary.password)"
                          @input="$v.secondary.password.$touch()"
                        />
                        <b-form-invalid-feedback
                          role="alert"
                          data-test-id="smtpSettings-text-secondaryPasswordInvalid"
                        >
                          <template v-if="!$v.secondary.password.required">
                            {{ $t('global.form.fieldRequired') }}
                          </template>
                          <template
                            v-if="
                              $v.secondary.password.required &&
                              !$v.secondary.password.pattern
                            "
                          >
                            {{ $t('global.form.invalidFormat') }}
                          </template>
                        </b-form-invalid-feedback>
                      </input-password-toggle>
                    </b-form-group>
                  </div>
                </div>
              </div>

              <!-- Server Configuration Section -->
              <div
                class="smtp-section"
                data-test-id="smtpSettings-section-secondaryServerConfiguration"
              >
                <div
                  class="smtp-card-header"
                  data-test-id="smtpSettings-header-secondaryServerConfiguration"
                >
                  <span
                    class="smtp-card-title"
                    data-test-id="smtpSettings-title-secondaryServerConfiguration"
                  >
                    <icon-server />
                    {{ $t('pageSmtp.serverConfiguration') }}
                  </span>
                </div>
                <div class="smtp-row"></div>
                <div class="smtp-row">
                  <div class="smtp-col">
                    <label
                      for="secondary-server-address"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondaryServerAddress"
                    >
                      {{ $t('pageSmtp.labelServerAddress') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-secondaryServerAddressHelp"
                        :title="$t('pageSmtp.serverAddressHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="secondary-server-address">
                      <b-form-input
                        id="secondary-server-address"
                        v-model="secondary.serverAddress"
                        data-test-id="smtp-input-serverAddressSecondary"
                        :disabled="!secondary.enableConfiguration"
                        :state="getValidationState($v.secondary.serverAddress)"
                        @input="$v.secondary.serverAddress.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-secondaryServerAddressInvalid"
                      >
                        <template v-if="!$v.secondary.serverAddress.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template
                          v-if="
                            $v.secondary.serverAddress.required &&
                            !$v.secondary.serverAddress.pattern
                          "
                        >
                          {{ $t('global.form.invalidFormat') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="port"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondaryPort"
                    >
                      {{ $t('pageSmtp.labelPort') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-secondaryPortHelp"
                        :title="$t('pageSmtp.portHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="port">
                      <b-form-input
                        id="secondary-port"
                        v-model="secondary.port"
                        data-test-id="smtpSettings-input-portSecondary"
                        :disabled="!secondary.enableConfiguration"
                        :state="getValidationState($v.secondary.port)"
                        @input="$v.secondary.port.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-secondaryPortInvalid"
                      >
                        <template v-if="!$v.secondary.port.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template
                          v-if="
                            $v.secondary.port.required &&
                            !$v.secondary.port.pattern
                          "
                        >
                          {{ $t('pageSmtp.PortRangeRequired') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="smtp-sender-email-address"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondarySenderEmailAddress"
                    >
                      {{ $t('pageSmtp.labelSenderEmailAddress') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-secondarySenderEmailAddressHelp"
                        :title="$t('pageSmtp.senderEmailAddressHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-group label-for="smtp-sender-email-address">
                      <b-form-input
                        id="secondary-smtp-sender-email-address"
                        v-model="secondary.senderEmailAddress"
                        data-test-id="smtp-input-senderEmailAddressSecondary"
                        :disabled="!secondary.enableConfiguration"
                        :state="
                          getValidationState($v.secondary.senderEmailAddress)
                        "
                        @input="$v.secondary.senderEmailAddress.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-secondarySenderEmailAddressInvalid"
                      >
                        <template
                          v-if="!$v.secondary.senderEmailAddress.required"
                        >
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template v-if="!$v.secondary.senderEmailAddress.email">
                          {{ $t('global.form.invalidFormat') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                </div>
              </div>

              <!-- TLS Configuration Section -->
              <div
                class="smtp-section"
                data-test-id="smtpSettings-section-secondaryTls"
              >
                <div
                  class="smtp-card-header"
                  data-test-id="smtpSettings-header-secondaryTls"
                >
                  <span
                    class="smtp-card-title"
                    data-test-id="smtpSettings-title-secondaryTls"
                  >
                    <icon-security />
                    {{ $t('pageSmtp.tlsEnable') }}
                  </span>
                  <b-form-checkbox
                    id="secondary-tls-enable"
                    v-model="secondary.tlsEnable"
                    :disabled="!secondary.enableConfiguration"
                    data-test-id="secondary-enable-tls"
                    switch
                    class="smtp-switch"
                  >
                    <span
                      v-if="secondary.tlsEnable"
                      data-test-id="smtpSettings-text-secondaryTlsEnabled"
                    >
                      {{ $t('global.status.enabled') }}
                    </span>
                    <span
                      v-else
                      data-test-id="smtpSettings-text-secondaryTlsDisabled"
                    >
                      {{ $t('global.status.disabled') }}
                    </span>
                  </b-form-checkbox>
                </div>
                <div class="smtp-row"></div>
                <div v-if="secondary.tlsEnable" class="smtp-row">
                  <div class="smtp-col">
                    <label
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondaryOAuthEnable"
                    >
                      {{ $t('pageSmtp.oAuthEnable') }}
                    </label>
                    <b-form-group label-for="secondary-oauth-enable">
                      <b-form-checkbox
                        id="secondary-oauth-enable"
                        v-model="secondary.oAuthEnable"
                        :disabled="!secondary.enableConfiguration"
                        data-test-id="secondary-enable-oauth"
                        switch
                      >
                        <span
                          v-if="secondary.oAuthEnable"
                          data-test-id="smtpSettings-text-secondaryOAuthEnabled"
                        >
                          {{ $t('global.status.enabled') }}
                        </span>
                        <span
                          v-else
                          data-test-id="smtpSettings-text-secondaryOAuthDisabled"
                        >
                          {{ $t('global.status.disabled') }}
                        </span>
                      </b-form-checkbox>
                    </b-form-group>
                  </div>
                  <div v-if="secondary.oAuthEnable" class="smtp-col">
                    <label
                      for="secondary-oauth-access-token"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondaryOAuthAccessToken"
                    >
                      {{ $t('pageSmtp.oAuthAccessToken') }}
                    </label>
                    <b-form-group label-for="secondary-oauth-access-token">
                      <b-form-input
                        id="secondary-oauth-access-token"
                        v-model="secondary.accessToken"
                        :disabled="!secondary.enableConfiguration"
                        :state="getValidationState($v.secondary.accessToken)"
                        data-test-id="secondary-input-access-token"
                        @input="$v.secondary.accessToken.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="smtpSettings-text-secondaryAccessTokenInvalid"
                      >
                        <template v-if="!$v.secondary.accessToken.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </div>
                </div>
                <div class="smtp-row"></div>
                <div
                  v-if="secondary.tlsEnable && !secondary.oAuthEnable"
                  class="smtp-row"
                >
                  <div class="smtp-col">
                    <label
                      for="secondary-certificate-cacertPEM"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondaryCacertPEM"
                    >
                      {{ $t('pageSmtp.cacertPEM') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-secondaryCacertPEMHelp"
                        :title="$t('pageSmtp.cacertPEMHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-file
                      id="secondary-certificate-cacertPEM"
                      v-model="secondary.cacertPEM"
                      data-test-id="smtpSettings-file-secondaryCertificateCacertPEM"
                      accept=".pem"
                      :disabled="isButtonDisable"
                      :state="getValidationState($v.secondary.cacertPEM)"
                      :placeholder="$t('pageSmtp.chooseFile')"
                      browse-class="custom-browse-btn"
                      @input="onFileUpload($event, 'CACERT', 'secondary')"
                    />
                    <div
                      v-if="secondaryCacertModifiedDate"
                      class="text-muted mt-1"
                      data-test-id="smtpSettings-text-secondaryCacertModifiedDate"
                    >
                      Last Modified Date: {{ secondaryCacertModifiedDate }}
                    </div>
                    <b-form-invalid-feedback
                      role="alert"
                      data-test-id="smtpSettings-text-secondaryCacertPEMInvalid"
                    >
                      {{ $t('global.form.required') }}
                    </b-form-invalid-feedback>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="secondary-certificate-serverCRT"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondaryServerCRT"
                    >
                      {{ $t('pageSmtp.serverCRT') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-secondaryServerCRTHelp"
                        :title="$t('pageSmtp.serverCRTHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-file
                      id="secondary-certificate-serverCRT"
                      v-model="secondary.serverCRT"
                      data-test-id="smtpSettings-file-secondaryCertificateServerCRT"
                      accept=".pem"
                      :disabled="isButtonDisable"
                      :state="getValidationState($v.secondary.serverCRT)"
                      :placeholder="$t('pageSmtp.chooseFile')"
                      browse-class="custom-browse-btn"
                      @input="onFileUpload($event, 'ServerCRT', 'secondary')"
                    />
                    <div
                      v-if="secondaryServerCRTModifiedDate"
                      class="text-muted mt-1"
                      data-test-id="smtpSettings-text-secondaryServerCRTModifiedDate"
                    >
                      Last Modified Date: {{ secondaryServerCRTModifiedDate }}
                    </div>
                    <b-form-invalid-feedback
                      role="alert"
                      data-test-id="smtpSettings-text-secondaryServerCRTInvalid"
                    >
                      {{ $t('global.form.required') }}
                    </b-form-invalid-feedback>
                  </div>
                  <div class="smtp-col">
                    <label
                      for="secondary-certificate-serverKey"
                      class="d-flex align-items-center"
                      data-test-id="smtpSettings-label-secondaryServerKey"
                    >
                      {{ $t('pageSmtp.serverKey') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="smtpSettings-icon-secondaryServerKeyHelp"
                        :title="$t('pageSmtp.serverKeyHelp')"
                        class="ml-1 align-middle"
                      />
                    </label>
                    <b-form-file
                      id="secondary-certificate-serverKey"
                      v-model="secondary.serverKey"
                      data-test-id="smtpSettings-file-secondaryCertificateServerKey"
                      accept=".pem"
                      :disabled="isButtonDisable"
                      :state="getValidationState($v.secondary.serverKey)"
                      :placeholder="$t('pageSmtp.chooseFile')"
                      browse-class="custom-browse-btn"
                      @input="onFileUpload($event, 'ServerKey', 'secondary')"
                    />
                    <div
                      v-if="secondaryServerKeyModifiedDate"
                      class="text-muted mt-1"
                      data-test-id="smtpSettings-text-secondaryServerKeyModifiedDate"
                    >
                      Last Modified Date: {{ secondaryServerKeyModifiedDate }}
                    </div>
                    <b-form-invalid-feedback
                      role="alert"
                      data-test-id="smtpSettings-text-secondaryServerKeyInvalid"
                    >
                      {{ $t('global.form.required') }}
                    </b-form-invalid-feedback>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Action Buttons -->
          <div class="smtp-footer" data-test-id="smtpSettings-container-footer">
            <b-button
              variant="primary"
              type="submit"
              :disabled="isButtonDisable"
              data-test-id="smtp-button-saveSettings"
              class="smtp-save-btn"
            >
              <icon-save />
              {{ $t('global.action.save') }}
            </b-button>
          </div>
        </b-form>
      </div>
    </div>
  </b-container>
</template>

<script>
import { requiredIf } from 'vuelidate/lib/validators';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import LicenseExpiryAlert from '@/components/Global/LicenseExpiryAlert';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconUser from '@carbon/icons-vue/es/user--avatar/20';
import IconServer from '@carbon/icons-vue/es/data--base/20';
import IconSecurity from '@carbon/icons-vue/es/security/20';
import InputPasswordToggle from '@/components/Global/InputPasswordToggle';
import LicensecheckMixin from '@/components/Mixins/LicensecheckMixin';
import IconSave from '@carbon/icons-vue/es/save/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
import './smtpSettings.scss';

export default {
  name: 'SmtpSettings',
  components: {
    LicenseExpiryAlert,
    IconSettings,
    IconUser,
    IconServer,
    IconSecurity,
    InputPasswordToggle,
    IconSave,
  },
  mixins: [BVToastMixin, VuelidateMixin, LoadingBarMixin, LicensecheckMixin],
  data() {
    return {
      primary: {
        serverAddress: '',
        port: null,
        senderEmailAddress: '',
        enableConfiguration: false,
        tlsEnable: false,
        authentication: false,
        username: '',
        password: '',
        cacertPEM: '',
        serverCRT: '',
        serverKey: '',
        cacertModifiedDate: '',
        serverKeyModifiedDate: '',
        serverCRTModifiedDate: '',
        oAuthEnable: false,
        accessToken: '',
      },
      secondary: {
        serverAddress: '',
        port: null,
        senderEmailAddress: '',
        enableConfiguration: false,
        tlsEnable: false,
        authentication: false,
        username: '',
        password: '',
        cacertPEM: '',
        serverCRT: '',
        serverKey: '',
        cacertModifiedDate: '',
        serverKeyModifiedDate: '',
        serverCRTModifiedDate: '',
        oAuthEnable: false,
        accessToken: '',
      },
      primaryConfiguration: true,
      secondaryConfiguration: true,
      loading,
      licenseName: 'SMTP',
      showHelp: false,
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    primaryCacertModifiedDate() {
      return this.$store.getters['smtp/isPrimaryConfig'].cacertModifiedDate;
    },
    primaryServerCRTModifiedDate() {
      return this.$store.getters['smtp/isPrimaryConfig'].serverCrtModifiedDate;
    },
    primaryServerKeyModifiedDate() {
      return this.$store.getters['smtp/isPrimaryConfig'].serverKeyModifiedDate;
    },
    secondaryCacertModifiedDate() {
      return this.$store.getters['smtp/isSecondaryConfig'].cacertModifiedDate;
    },
    secondaryServerCRTModifiedDate() {
      return this.$store.getters['smtp/isSecondaryConfig']
        .serverCrtModifiedDate;
    },
    secondaryServerKeyModifiedDate() {
      return this.$store.getters['smtp/isSecondaryConfig']
        .serverKeyModifiedDate;
    },
  },
  validations() {
    return {
      primary: {
        serverAddress: {
          required: requiredIf(function (primary) {
            if (primary.enableConfiguration) {
              return true;
            }
          }),
          pattern: function (val, primary) {
            if (primary.enableConfiguration) {
              return this.serverAddressValidation(val);
            } else return true;
          },
        },
        port: {
          required: requiredIf(function (primary) {
            if (primary.enableConfiguration) {
              return true;
            }
          }),
          pattern: function (val, primary) {
            if (primary.enableConfiguration) {
              return this.portValidation(val);
            } else return true;
          },
        },
        senderEmailAddress: {
          required: requiredIf(function (primary) {
            if (primary.enableConfiguration) {
              return true;
            }
          }),
          email: function (val) {
            return !val ? true : this.emailValidation(val);
          },
        },
        username: {
          required: requiredIf(function (primary) {
            if (primary.enableConfiguration && primary.authentication) {
              return true;
            }
          }),
        },
        password: {
          required: requiredIf(function (primary) {
            if (primary.enableConfiguration && primary.authentication) {
              return true;
            }
          }),
        },
        cacertPEM: {
          required: requiredIf(function (primary) {
            if (
              primary.enableConfiguration &&
              primary.tlsEnable &&
              !this.primaryCacertModifiedDate &&
              !primary.oAuthEnable
            ) {
              return true;
            }
          }),
        },
        serverCRT: {
          required: requiredIf(function (primary) {
            if (
              primary.enableConfiguration &&
              primary.tlsEnable &&
              !this.primaryServerCRTModifiedDate &&
              !primary.oAuthEnable
            ) {
              return true;
            }
          }),
        },
        serverKey: {
          required: requiredIf(function (primary) {
            if (
              primary.enableConfiguration &&
              primary.tlsEnable &&
              !this.primaryServerKeyModifiedDate &&
              !primary.oAuthEnable
            ) {
              return true;
            }
          }),
        },
        accessToken: {
          required: requiredIf(function (primary) {
            if (
              primary.enableConfiguration &&
              primary.tlsEnable &&
              primary.oAuthEnable
            ) {
              return true;
            }
          }),
        },
      },
      secondary: {
        serverAddress: {
          required: requiredIf(function (secondary) {
            if (secondary.enableConfiguration) {
              return true;
            }
          }),
          pattern: function (val, secondary) {
            if (secondary.enableConfiguration) {
              return this.serverAddressValidation(val);
            } else return true;
          },
        },
        port: {
          required: requiredIf(function (secondary) {
            if (secondary.enableConfiguration) {
              return true;
            }
          }),
          pattern: function (val, secondary) {
            if (secondary.enableConfiguration) {
              return this.portValidation(val);
            } else return true;
          },
        },
        senderEmailAddress: {
          required: requiredIf(function (secondary) {
            if (secondary.enableConfiguration) {
              return true;
            }
          }),
          email: function (val) {
            return !val ? true : this.emailValidation(val);
          },
        },
        username: {
          required: requiredIf(function (secondary) {
            if (secondary.enableConfiguration && secondary.authentication) {
              return true;
            }
          }),
        },
        password: {
          required: requiredIf(function (secondary) {
            if (secondary.enableConfiguration && secondary.authentication) {
              return true;
            }
          }),
        },
        cacertPEM: {
          required: requiredIf(function (secondary) {
            if (
              secondary.enableConfiguration &&
              secondary.tlsEnable &&
              !this.secondaryCacertModifiedDate &&
              !secondary.oAuthEnable
            ) {
              return true;
            }
          }),
        },
        serverCRT: {
          required: requiredIf(function (secondary) {
            if (
              secondary.enableConfiguration &&
              secondary.tlsEnable &&
              !this.secondaryServerCRTModifiedDate &&
              !secondary.oAuthEnable
            ) {
              return true;
            }
          }),
        },
        serverKey: {
          required: requiredIf(function (secondary) {
            if (
              secondary.enableConfiguration &&
              secondary.tlsEnable &&
              !this.secondaryServerKeyModifiedDate &&
              !secondary.oAuthEnable
            ) {
              return true;
            }
          }),
        },
        accessToken: {
          required: requiredIf(function (secondary) {
            if (
              secondary.enableConfiguration &&
              secondary.tlsEnable &&
              secondary.oAuthEnable
            ) {
              return true;
            }
          }),
        },
      },
    };
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('smtp/getSMTPdata')
      .then(() => {
        this.primary.enableConfiguration =
          this.$store.getters['smtp/isPrimaryConfig'].smtpServiceEnabled;
        this.secondary.enableConfiguration =
          this.$store.getters['smtp/isSecondaryConfig'].smtpServiceEnabled;
        this.primaryConfiguration = true;
        this.updateSMTPPrimaryData();
        this.secondaryConfiguration = true;
        this.updateSMTPSecondaryData();
      })
      .catch(({ message }) => {
        this.errorToast(message);
      })
      .finally(() => {
        this.endLoader();
      });
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      let data = {
        Oem: {
          Ami: {
            SMTP: {
              PrimaryConfiguration: { Enable: false },
              SecondaryConfiguration: { Enable: false },
            },
          },
        },
      };
      if (this.primary.enableConfiguration) {
        const primaryConfig = {
          Authentication: this.primary.authentication,
          Enable: this.primary.enableConfiguration,
          Host: this.primary.serverAddress,
          Port: parseInt(this.primary.port),
          Sender: this.primary.senderEmailAddress,
          TLSEnable: this.primary.tlsEnable,
          OAUTH: this.primary.tlsEnable ? this.primary.oAuthEnable : false,
          AccessToken: this.primary.tlsEnable ? this.primary.accessToken : '',
        };
        if (this.primary.authentication) {
          primaryConfig.UserName = this.primary.username;
          primaryConfig.Password = this.primary.password;
        }
        data.Oem.Ami.SMTP.PrimaryConfiguration = primaryConfig;
      }
      if (this.secondary.enableConfiguration) {
        const secondaryConfig = {
          Authentication: this.secondary.authentication,
          Enable: this.secondary.enableConfiguration,
          Host: this.secondary.serverAddress,
          Port: parseInt(this.secondary.port),
          Sender: this.secondary.senderEmailAddress,
          TLSEnable: this.secondary.tlsEnable,
          OAUTH: this.secondary.tlsEnable ? this.secondary.oAuthEnable : false,
          AccessToken: this.secondary.tlsEnable
            ? this.secondary.accessToken
            : '',
        };
        if (this.secondary.authentication) {
          secondaryConfig.UserName = this.secondary.username;
          secondaryConfig.Password = this.secondary.password;
        }
        data.Oem.Ami.SMTP.SecondaryConfiguration = secondaryConfig;
      }

      this.startLoader();
      this.$store
        .dispatch('smtp/setSMTPdata', data)
        .then((success) => {
          this.primary.enableConfiguration =
            this.$store.getters['smtp/isPrimaryConfig'].smtpServiceEnabled;
          this.secondary.enableConfiguration =
            this.$store.getters['smtp/isSecondaryConfig'].smtpServiceEnabled;
          this.primaryConfiguration = true;
          this.updateSMTPPrimaryData();
          this.secondaryConfiguration = true;
          this.updateSMTPSecondaryData();
          this.successToast(success);
        })
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => {
          this.$v.primary.$reset();
          this.$v.secondary.$reset();
          this.endLoader();
        });
    },
    enablePrimaryConfiguration() {
      this.resetPrimary();
    },
    enableSecondaryConfiguration() {
      this.resetSecondary();
    },
    resetPrimary() {
      this.primaryConfiguration = true;
      this.updateSMTPPrimaryData();
    },
    resetSecondary() {
      this.secondaryConfiguration = true;
      this.updateSMTPSecondaryData();
    },
    updateSMTPPrimaryData() {
      if (this.primaryConfiguration) {
        this.primary.serverAddress =
          this.$store.getters['smtp/isPrimaryConfig'].serverAddress;
        this.primary.port = this.$store.getters['smtp/isPrimaryConfig'].port;
        this.primary.senderEmailAddress =
          this.$store.getters['smtp/isPrimaryConfig'].senderEmailAddress;
        this.primary.tlsEnable =
          this.$store.getters['smtp/isPrimaryConfig'].tlsEnable;
        this.primary.authentication =
          this.$store.getters['smtp/isPrimaryConfig'].authentication;
        this.primary.username =
          this.$store.getters['smtp/isPrimaryConfig'].username;
        this.primary.password =
          this.$store.getters['smtp/isPrimaryConfig'].password;
        this.primary.cacertModifiedDate =
          this.$store.getters['smtp/isPrimaryConfig'].cacertModifiedDate;
        this.primary.serverKeyModifiedDate =
          this.$store.getters['smtp/isPrimaryConfig'].serverKeyModifiedDate;
        this.primary.serverCRTModifiedDate =
          this.$store.getters['smtp/isPrimaryConfig'].serverCrtModifiedDate;
        this.primary.oAuthEnable =
          this.$store.getters['smtp/isPrimaryConfig'].oAuthEnable;
        this.primary.accessToken =
          this.$store.getters['smtp/isPrimaryConfig'].accessToken;
      } else {
        this.primary.cacertModifiedDate =
          this.$store.getters['smtp/isPrimaryConfig'].cacertModifiedDate;
        this.primary.serverKeyModifiedDate =
          this.$store.getters['smtp/isPrimaryConfig'].serverKeyModifiedDate;
        this.primary.serverCRTModifiedDate =
          this.$store.getters['smtp/isPrimaryConfig'].serverCrtModifiedDate;
      }
    },
    updateSMTPSecondaryData() {
      if (this.secondaryConfiguration) {
        this.secondary.serverAddress =
          this.$store.getters['smtp/isSecondaryConfig'].serverAddress;
        this.secondary.port =
          this.$store.getters['smtp/isSecondaryConfig'].port;
        this.secondary.senderEmailAddress =
          this.$store.getters['smtp/isSecondaryConfig'].senderEmailAddress;
        this.secondary.tlsEnable =
          this.$store.getters['smtp/isSecondaryConfig'].tlsEnable;
        this.secondary.authentication =
          this.$store.getters['smtp/isSecondaryConfig'].authentication;
        this.secondary.username =
          this.$store.getters['smtp/isSecondaryConfig'].username;
        this.secondary.password =
          this.$store.getters['smtp/isSecondaryConfig'].password;
        this.secondary.cacertModifiedDate =
          this.$store.getters['smtp/isSecondaryConfig'].cacertModifiedDate;
        this.secondary.serverKeyModifiedDate =
          this.$store.getters['smtp/isSecondaryConfig'].serverKeyModifiedDate;
        this.secondary.serverCRTModifiedDate =
          this.$store.getters['smtp/isSecondaryConfig'].serverCrtModifiedDate;
        this.secondary.oAuthEnable =
          this.$store.getters['smtp/isSecondaryConfig'].oAuthEnable;
        this.secondary.accessToken =
          this.$store.getters['smtp/isSecondaryConfig'].accessToken;
      } else {
        this.secondary.cacertModifiedDate =
          this.$store.getters['smtp/isSecondaryConfig'].cacertModifiedDate;
        this.secondary.serverKeyModifiedDate =
          this.$store.getters['smtp/isSecondaryConfig'].serverKeyModifiedDate;
        this.secondary.serverCRTModifiedDate =
          this.$store.getters['smtp/isSecondaryConfig'].serverCrtModifiedDate;
      }
    },
    serverAddressValidation(value) {
      if (
        (!/((^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$)|(^((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?$))/.test(
          value,
        ) ||
          /^localhost$|^127(?:\.[0-9]+){0,2}\.[0-9]+$|^(?:0*\\:)*?:?0*1$/.test(
            value,
          ) ||
          (value != undefined &&
            value != null &&
            (String(value).charAt(0) == '0' ||
              '#255.255.255.0#0.24.56.4#255.255.255.255#'.indexOf(
                '#' + value + '#',
              ) > -1)) ||
          value.trim() == '::') &&
        !/^(?=.{1,253}\.?$)([a-z][a-z0-9\\-]{0,61}[a-z0-9]\.)+([a-z]{2,63}|xn--[a-z0-9\\-]{1,58}[a-z0-9])\.?$/i.test(
          value,
        )
      ) {
        return false;
      } else {
        return true;
      }
    },
    portValidation(value) {
      if (!(value >= 1 && value <= 65535 && /^([0-9]*)$/.test(value))) {
        return false;
      } else {
        return true;
      }
    },
    emailValidation(value) {
      if (!value || value.trim() === '') {
        return true;
      }
      // Total email length must not exceed 254 characters
      if (value.length > 254) {
        return false;
      }
      // Must contain exactly one @ symbol
      const parts = value.split('@');
      if (parts.length !== 2) {
        return false;
      }
      const localPart = parts[0];
      const domainPart = parts[1];
      // Local part max 64 characters per RFC 5321
      if (localPart.length < 1 || localPart.length > 64) {
        return false;
      }
      // Local part: only allow alphanumeric, dot, underscore, hyphen, plus
      if (!/^[a-zA-Z0-9._+-]+$/.test(localPart)) {
        return false;
      }
      // Local part must not start or end with a dot
      if (localPart.startsWith('.') || localPart.endsWith('.')) {
        return false;
      }
      // Local part must not have consecutive dots
      if (localPart.includes('..')) {
        return false;
      }
      // Domain part validation
      if (
        !/^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*\.[a-zA-Z]{2,63}$/.test(
          domainPart,
        )
      ) {
        return false;
      }
      return true;
    },
    primaryAuthChange() {
      this.primary.username = '';
      this.primary.password = '';
    },
    secondaryAuthChange() {
      this.secondary.username = '';
      this.secondary.password = '';
    },
    onFileUpload(file, type, config) {
      if (file) {
        this.startLoader();
        this.$store
          .dispatch('smtp/addNewCertificate', { file, type, config })
          .then((success) => {
            this.primaryConfiguration = false;
            this.updateSMTPPrimaryData();
            this.secondaryConfiguration = false;
            this.updateSMTPSecondaryData();
            if (config == 'primary') this.primary.tlsEnable = true;
            else this.secondary.tlsEnable = true;
            this.successToast(success);
          })
          .catch(({ message }) => {
            if (type === 'CACERT') this[config].cacertPEM = null;
            else if (type === 'ServerCRT') this[config].serverCRT = null;
            else if (type === 'ServerKey') this[config].serverKey = null;
            this.errorToast(message);
          })
          .finally(() => this.endLoader());
      }
    },
  },
};
</script>
<style scoped lang="scss">
@import './smtpSettings.scss';
</style>
