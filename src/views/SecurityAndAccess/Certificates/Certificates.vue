<template>
  <b-container fluid="xl" class="certificates-container">
    <!-- Redesigned Header Card matching IPMI Event Logs exactly -->
    <div
      class="page-header-card event-logs-header minimal"
      data-test-id="certificates-header-page"
    >
      <div class="header-content">
        <div class="header-left">
          <div class="header-text">
            <div class="header-title">
              <h1 data-test-id="certificates-title-page">
                {{ $t('appPageTitle.certificates') }}
                <!-- <b-icon-question-circle
                  v-b-tooltip.click
                  :title="$t('pageCertificates.helpToggle')"
                  class="help-toggle-icon ml-2"
                  font-scale="1"
                  @click="showHelp = !showHelp"
                /> -->
              </h1>
            </div>
            <p class="sub-heading" data-test-id="certificates-text-subtitle">
              {{
                $t('pageCertificates.subtitle') ||
                'Manage server certificates and certificate authorities'
              }}
            </p>
          </div>
        </div>
      </div>
      <div class="header-stats" data-test-id="certificates-container-stats">
        <div
          class="stat-card-mini"
          data-test-id="certificates-statCard-totalCertificates"
        >
          <div class="stat-content">
            <div
              class="stat-value"
              data-test-id="certificates-value-totalCertificates"
            >
              {{ certificates ? certificates.length : 0 }}
            </div>
            <div
              class="stat-label"
              data-test-id="certificates-label-totalCertificates"
            >
              Total Certificates
            </div>
          </div>
        </div>
        <div
          class="stat-card-mini ok"
          data-test-id="certificates-statCard-validCertificates"
        >
          <div class="stat-content">
            <div
              class="stat-value"
              data-test-id="certificates-value-validCertificates"
            >
              {{
                certificates.filter(
                  (c) => getDaysUntilExpired(c.validUntil) > 0,
                ).length
              }}
            </div>
            <div
              class="stat-label"
              data-test-id="certificates-label-validCertificates"
            >
              Valid Certificates
            </div>
          </div>
        </div>
        <div
          class="stat-card-mini warning"
          data-test-id="certificates-statCard-expiringSoon"
        >
          <div class="stat-content">
            <div
              class="stat-value"
              data-test-id="certificates-value-expiringSoon"
            >
              {{
                certificates.filter(
                  (c) =>
                    getDaysUntilExpired(c.validUntil) > 0 &&
                    getDaysUntilExpired(c.validUntil) < 31,
                ).length
              }}
            </div>
            <div
              class="stat-label"
              data-test-id="certificates-label-expiringSoon"
            >
              Expiring Soon
            </div>
          </div>
        </div>
        <div
          class="stat-card-mini critical"
          data-test-id="certificates-statCard-expired"
        >
          <div class="stat-content">
            <div class="stat-value" data-test-id="certificates-value-expired">
              {{
                certificates.filter(
                  (c) => getDaysUntilExpired(c.validUntil) < 1,
                ).length
              }}
            </div>
            <div class="stat-label" data-test-id="certificates-label-expired">
              Expired
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Certificates Table Card -->
    <!-- Expired certificates banner -->
    <b-row>
      <b-col xl="11">
        <alert
          :show="expiredCertificateTypes.length > 0"
          variant="danger"
          data-test-id="certificates-alert-certificatesExpired"
        >
          <template v-if="expiredCertificateTypes.length > 1">
            {{ $t('pageCertificates.alert.certificatesExpiredMessage') }}
          </template>
          <template v-else>
            {{
              $t('pageCertificates.alert.certificateExpiredMessage', {
                certificate: expiredCertificateTypes[0],
              })
            }}
          </template>
        </alert>
        <!-- Expiring certificates banner -->
        <alert
          :show="expiringCertificateTypes.length > 0"
          variant="warning"
          data-test-id="certificates-alert-certificatesExpiring"
        >
          <template v-if="expiringCertificateTypes.length > 1">
            {{ $t('pageCertificates.alert.certificatesExpiringMessage') }}
          </template>
          <template v-else>
            {{
              $t('pageCertificates.alert.certificateExpiringMessage', {
                certificate: expiringCertificateTypes[0],
              })
            }}
          </template>
        </alert>
      </b-col>
    </b-row>

    <!-- Certificates Table Card -->
    <div class="cert-table card" data-test-id="certificates-card-certificates">
      <div class="table-header" data-test-id="certificates-header-certificates">
        <h2 data-test-id="certificates-title-certificates">
          <icon-certificate data-test-id="certificates-icon-certificate" />
          {{ $t('pageCertificates.table.certificate') }}
          <b-icon-question-circle
            v-if="showHelp"
            v-b-tooltip.hover
            data-test-id="certificates-icon-titleHelp"
            :title="$t('pageCertificates.table.titleHelp')"
            class="ml-1"
          />
        </h2>
        <div class="header-actions">
          <button
            v-b-modal.generate-csr
            class="header-btn secondary"
            data-test-id="certificates-button-generateCsr"
            :disabled="isButtonDisable"
          >
            <icon-document />
            {{ getGenerateCsrLabel }}
          </button>

          <b-button
            v-b-modal.certificate-enrollment
            data-test-id="certificates-button-enrollment"
            variant="primary"
            :disabled="isButtonDisable"
          >
            <icon-certificate />
            {{ $t('pageCertificates.enrollment.title') }}
          </b-button>

          <b-button
            data-test-id="certificates-button-initModalUploadCertificate"
            variant="primary"
            :disabled="certificatesForUpload.length === 0 || isButtonDisable"
            @click="initModalUploadCertificate(null)"
          >
            <icon-add />
            {{ $t('pageCertificates.addNewCertificate') }}
          </b-button>
        </div>
      </div>
      <b-table
        data-test-id="certificates-table-certificates"
        responsive="md"
        show-empty
        hover
        :busy="isBusy"
        :fields="fields"
        :items="tableItems"
        :empty-text="$t('global.table.emptyMessage')"
        class="certificates-table"
      >
        <template #cell(expandRow)="row">
          <b-button
            :data-test-id="`certificates-button-expandRowLabel-${row.index}`"
            variant="link"
            :aria-label="expandRowLabel"
            :title="expandRowLabel"
            class="btn-icon-only"
            @click="toggleRowDetails(row)"
          >
            <icon-chevron />
          </b-button>
        </template>
        <template #row-details="{ item, index }">
          <b-container
            fluid
            :data-test-id="`certificates-container-rowDetails-${index}`"
          >
            <b-row>
              <b-col>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-certificateVersion-${index}`"
                  >
                    {{ $t('pageCertificates.table.certificateVersion') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-certificateVersionHelp-${index}`"
                      :title="
                        $t('pageCertificates.table.certificateVersionHelp')
                      "
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-certificateVersion-${index}`"
                  >
                    {{ dataFormatter(item.certificateVersion) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-serialNumber-${index}`"
                  >
                    {{ $t('pageCertificates.table.serialNumber') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-serialNumberHelp-${index}`"
                      :title="$t('pageCertificates.table.serialNumberHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-serialNumber-${index}`"
                  >
                    {{ dataFormatter(item.serialNumber) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-signatureAlgorithm-${index}`"
                  >
                    {{ $t('pageCertificates.table.signatureAlgorithm') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-signatureAlgorithmHelp-${index}`"
                      :title="
                        $t('pageCertificates.table.signatureAlgorithmHelp')
                      "
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-signatureAlgorithm-${index}`"
                  >
                    {{ dataFormatter(item.signatureAlgorithm) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-publicKey-${index}`"
                  >
                    {{ $t('pageCertificates.table.publicKey') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-publicKeyHelp-${index}`"
                      :title="$t('pageCertificates.table.publicKeyHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd :data-test-id="`certificates-value-publicKey-${index}`">
                    {{ dataFormatter(item.publicKey) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuerOrganization-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuerOrganization') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuerOrganizationHelp-${index}`"
                      :title="
                        $t('pageCertificates.table.issuerOrganizationHelp')
                      "
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuerOrganization-${index}`"
                  >
                    {{ dataFormatter(item.issuedByOrganization) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuerCommonName-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuerCommonName') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuerCommonNameHelp-${index}`"
                      :title="$t('pageCertificates.table.issuerCommonNameHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuerCommonName-${index}`"
                  >
                    {{ dataFormatter(item.issuedBy) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuerOrganizationalUnit-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuerOrganizationalUnit') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuerOrganizationalUnitHelp-${index}`"
                      :title="
                        $t(
                          'pageCertificates.table.issuerOrganizationalUnitHelp',
                        )
                      "
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuerOrganizationalUnit-${index}`"
                  >
                    {{ dataFormatter(item.issuedByOrganizationalUnit) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuerCity-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuerCity') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuerCityHelp-${index}`"
                      :title="$t('pageCertificates.table.issuerCityHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd :data-test-id="`certificates-value-issuerCity-${index}`">
                    {{ dataFormatter(item.issuedByCity) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuerState-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuerState') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuerStateHelp-${index}`"
                      :title="$t('pageCertificates.table.issuerStateHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd :data-test-id="`certificates-value-issuerState-${index}`">
                    {{ dataFormatter(item.issuedByState) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuerCountry-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuerCountry') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuerCountryHelp-${index}`"
                      :title="$t('pageCertificates.table.issuerCountryHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuerCountry-${index}`"
                  >
                    {{ dataFormatter(item.issuedByCountry) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuerEmailAddress-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuerEmailAddress') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuerEmailAddressHelp-${index}`"
                      :title="
                        $t('pageCertificates.table.issuerEmailAddressHelp')
                      "
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuerEmailAddress-${index}`"
                  >
                    {{ dataFormatter(item.issuerEmail) }}
                  </dd>
                </dl>
              </b-col>
              <b-col>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-validFrom-${index}`"
                  >
                    {{ $t('pageCertificates.table.validFrom') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-validFromHelp-${index}`"
                      :title="$t('pageCertificates.table.validFromHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    v-if="
                      isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
                        ? isValidDate(item.validFrom)
                        : item.validFrom
                    "
                    :data-test-id="`certificates-value-validFromDetail-${index}`"
                  >
                    {{ item.validFrom | formatDate }}
                    {{ item.validFrom | formatTime }}
                  </dd>
                  <dd
                    v-else
                    :data-test-id="`certificates-value-validFromDetail-${index}`"
                  >
                    --
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-validUntil-${index}`"
                  >
                    {{ $t('pageCertificates.table.validUntil') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-validUntilHelp-${index}`"
                      :title="$t('pageCertificates.table.validUntilHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    v-if="
                      isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
                        ? isValidDate(item.validUntil)
                        : item.validUntil
                    "
                    :data-test-id="`certificates-value-validUntilDetail-${index}`"
                  >
                    {{ item.validUntil | formatDate }}
                    {{ item.validUntil | formatTime }}
                    <span
                      v-if="getDaysUntilExpired(item.validUntil) > 0"
                      class="valid-badge"
                      :data-test-id="`certificates-badge-validity-${index}`"
                    >
                      {{ $t('pageCertificates.table.validBadge') }}
                    </span>
                    <span
                      v-else
                      class="expired-badge"
                      :data-test-id="`certificates-badge-validity-${index}`"
                    >
                      {{ $t('pageCertificates.table.expiredBadge') }}
                    </span>
                  </dd>
                  <dd
                    v-else
                    :data-test-id="`certificates-value-validUntilDetail-${index}`"
                  >
                    --
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuedToOrganization-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuedToOrganization') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuedToOrganizationHelp-${index}`"
                      :title="
                        $t('pageCertificates.table.issuedToOrganizationHelp')
                      "
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuedToOrganization-${index}`"
                  >
                    {{ dataFormatter(item.issuedToOrganization) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuedToCommonName-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuedToCommonName') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuedToCommonNameHelp-${index}`"
                      :title="
                        $t('pageCertificates.table.issuedToCommonNameHelp')
                      "
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuedToCommonName-${index}`"
                  >
                    {{ dataFormatter(item.issuedTo) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuedToOrganizationalUnit-${index}`"
                  >
                    {{
                      $t('pageCertificates.table.issuedToOrganizationalUnit')
                    }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuedToOrganizationalUnitHelp-${index}`"
                      :title="
                        $t(
                          'pageCertificates.table.issuedToOrganizationalUnitHelp',
                        )
                      "
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuedToOrganizationalUnit-${index}`"
                  >
                    {{ dataFormatter(item.issuedToOrganizationalUnit) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuedToCity-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuedToCity') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuedToCityHelp-${index}`"
                      :title="$t('pageCertificates.table.issuedToCityHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuedToCity-${index}`"
                  >
                    {{ dataFormatter(item.issuedToCity) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuedToState-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuedToState') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuedToStateHelp-${index}`"
                      :title="$t('pageCertificates.table.issuedToStateHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuedToState-${index}`"
                  >
                    {{ dataFormatter(item.issuedToState) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuedToCountry-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuedToCountry') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuedToCountryHelp-${index}`"
                      :title="$t('pageCertificates.table.issuedToCountryHelp')"
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuedToCountry-${index}`"
                  >
                    {{ dataFormatter(item.issuedToCountry) }}
                  </dd>
                </dl>
                <dl>
                  <dt
                    class="d-flex align-items-center"
                    :data-test-id="`certificates-label-issuedToEmailAddress-${index}`"
                  >
                    {{ $t('pageCertificates.table.issuedToEmailAddress') }}:
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :data-test-id="`certificates-icon-issuedToEmailAddressHelp-${index}`"
                      :title="
                        $t('pageCertificates.table.issuedToEmailAddressHelp')
                      "
                      class="ml-1"
                    />
                  </dt>
                  <dd
                    :data-test-id="`certificates-value-issuedToEmailAddress-${index}`"
                  >
                    {{ dataFormatter(item.issuedToEmail) }}
                  </dd>
                </dl>
              </b-col>
            </b-row>
          </b-container>
        </template>
        <template #cell(validFrom)="{ value, index }">
          <span :data-test-id="`certificates-value-validFrom-${index}`">
            {{ value | formatDate }}
          </span>
        </template>
        <template #cell(validUntil)="{ value, index }">
          <status-icon
            v-if="getDaysUntilExpired(value) < 31"
            :data-test-id="`certificates-icon-validUntilStatus-${index}`"
            :status="getIconStatus(value)"
          />
          <span :data-test-id="`certificates-value-validUntil-${index}`">
            {{ value | formatDate }}
          </span>
        </template>
        <template #cell(actions)="{ value, item, index: rowIndex }">
          <table-row-action
            v-for="(action, index) in value"
            :key="index"
            :data-test-id="`certificates-button-${action.value}Row-${rowIndex}`"
            :value="action.value"
            :title="action.title"
            :enabled="action.enabled"
            @click-table-action="onTableRowAction($event, item)"
          >
            <template #icon>
              <icon-replace v-if="action.value === 'replace'" />
              <icon-trashcan v-if="action.value === 'delete'" />
              <icon-enrollment v-if="action.value === 'enrollment'" />
            </template>
          </table-row-action>
        </template>
      </b-table>
    </div>

    <!-- Modals -->
    <modal-upload-certificate :certificate="modalCertificate" @ok="onModalOk" />
    <modal-generate-csr />
    <modal-enrollment />
  </b-container>
</template>

<script>
import IconReplace from '@carbon/icons-vue/es/renew/20';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import IconAdd from '@carbon/icons-vue/es/add/20';
import IconCertificate from '@carbon/icons-vue/es/security/20';
import IconDocument from '@carbon/icons-vue/es/document/20';
import IconEnrollment from '@carbon/icons-vue/es/play/20';

import ModalGenerateCsr from './ModalGenerateCsr';
import ModalUploadCertificate from './ModalUploadCertificate';
import ModalEnrollment from './ModalEnrollment';
import TableRowAction from '@/components/Global/TableRowAction';
import StatusIcon from '@/components/Global/StatusIcon';
import Alert from '@/components/Global/Alert';

import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
import TableRowExpandMixin from '@/components/Mixins/TableRowExpandMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import FeatureMixin from '@/components/Mixins/FeatureMixin';

export default {
  name: 'Certificates',
  components: {
    IconReplace,
    IconTrashcan,
    ModalGenerateCsr,
    ModalUploadCertificate,
    ModalEnrollment,
    StatusIcon,
    TableRowAction,
    IconChevron,
    IconAdd,
    IconCertificate,
    IconDocument,
    IconEnrollment,
    Alert,
  },
  mixins: [
    BVToastMixin,
    LoadingBarMixin,
    TableRowExpandMixin,
    DataFormatterMixin,
    FeatureMixin,
  ],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      isBusy: true,
      isEnrolling: false,
      modalCertificate: null,
      fileTypeCorrect: undefined,
      showHelp: false,
      fields: [
        {
          key: 'expandRow',
          label: '',
          tdClass: 'table-row-expand',
        },
        {
          key: 'certificate',
          label: this.$t('pageCertificates.table.certificate'),
        },
        {
          key: 'issuedBy',
          label: this.$t('pageCertificates.table.issuedBy'),
        },
        {
          key: 'issuedTo',
          label: this.$t('pageCertificates.table.issuedTo'),
        },
        {
          key: 'validFrom',
          label: this.$t('pageCertificates.table.validFrom'),
        },
        {
          key: 'validUntil',
          label: this.$t('pageCertificates.table.validUntil'),
        },
        {
          key: 'actions',
          label: '',
          tdClass: 'text-right text-nowrap',
        },
      ],
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    ...mapGetters('certificates', ['enrollmentEnabled']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    getGenerateCsrLabel() {
      return this.$t('pageCertificates.generateCsr') !==
        'pageCertificates.generateCsr'
        ? this.$t('pageCertificates.generateCsr')
        : 'Generate CSR';
    },
    certificates() {
      return this.$store.getters['certificates/allCertificates'];
    },
    tableItems() {
      return this.certificates.map((certificate) => {
        return {
          ...certificate,
          actions: [
            ...(certificate.type === 'HTTPS Certificate' &&
            this.enrollmentEnabled
              ? [
                  {
                    value: 'enrollment',
                    title: this.$t('pageCertificates.enrollment.trigger'),
                    enabled: !this.isButtonDisable && !this.isEnrolling,
                  },
                ]
              : []),
            {
              value: 'replace',
              title: this.$t('pageCertificates.replaceCertificate'),
            },
            {
              value: 'delete',
              title: this.$t('pageCertificates.deleteCertificate'),
              enabled:
                certificate.type !== 'HTTPS Certificate' &&
                certificate.type !== 'ASD Certificate'
                  ? true
                  : false,
            },
          ],
        };
      });
    },
    certificatesForUpload() {
      return this.$store.getters['certificates/availableUploadTypes'];
    },
    bmcTime() {
      return this.$store.getters['global/bmcTime'];
    },
    expiredCertificateTypes() {
      return this.certificates.reduce((acc, val) => {
        const daysUntilExpired = this.getDaysUntilExpired(val.validUntil);
        if (daysUntilExpired < 1) {
          acc.push(val.certificate || val.type);
        }
        return acc;
      }, []);
    },
    expiringCertificateTypes() {
      return this.certificates.reduce((acc, val) => {
        const daysUntilExpired = this.getDaysUntilExpired(val.validUntil);
        if (daysUntilExpired < 31 && daysUntilExpired > 0) {
          acc.push(val.certificate || val.type);
        }
        return acc;
      }, []);
    },
  },
  async created() {
    this.startLoader();
    this.$store.dispatch('certificates/getEnrollment').catch(() => {});
    await this.$store.dispatch('global/getBmcTime');
    this.$store
      .dispatch('certificates/getCertificates')
      .catch(() => {
        this.$store.commit('certificates/setCertificates', []);
      })
      .finally(() => {
        this.endLoader();
        this.isBusy = false;
      });
  },
  methods: {
    async triggerEnrollment() {
      if (!this.enrollmentEnabled || this.isButtonDisable || this.isEnrolling)
        return;
      this.isEnrolling = true;
      this.startLoader();
      try {
        const message = await this.$store.dispatch(
          'certificates/triggerEnrollment',
        );
        this.successToast(message);
      } catch ({ message }) {
        this.errorToast(message);
      } finally {
        this.isEnrolling = false;
        this.endLoader();
      }
    },
    isValidDate(value) {
      return value instanceof Date && !Number.isNaN(value.getTime());
    },
    onTableRowAction(event, rowItem) {
      switch (event) {
        case 'enrollment':
          if (rowItem.type === 'HTTPS Certificate') this.triggerEnrollment();
          break;
        case 'replace':
          this.initModalUploadCertificate(rowItem);
          break;
        case 'delete':
          this.initModalDeleteCertificate(rowItem);
          break;
        default:
          break;
      }
    },
    initModalUploadCertificate(certificate = null) {
      this.modalCertificate = certificate;
      this.$bvModal.show('upload-certificate');
    },
    initModalDeleteCertificate(certificate) {
      this.$bvModal
        .msgBoxConfirm(
          this.$t('pageCertificates.modal.deleteConfirmMessage', {
            issuedBy: certificate.issuedBy,
            certificate: certificate.certificate,
          }),
          {
            title: this.$t('pageCertificates.deleteCertificate'),
            okTitle: this.$t('global.action.delete'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          },
        )
        .then((deleteConfirmed) => {
          if (deleteConfirmed) this.deleteCertificate(certificate);
        });
    },
    onModalOk({ addNew, file, type, location }) {
      if (addNew) {
        // Upload a new certificate
        this.fileTypeCorrect = this.getIsFileTypeCorrect(file);
        if (this.fileTypeCorrect) {
          this.addNewCertificate(file, type);
        } else {
          this.errorToast(
            this.$t('pageCertificates.alert.incorrectCertificateFileType'),
            {
              title: this.$t('pageCertificates.toast.errorAddCertificate'),
            },
          );
        }
      } else {
        // Replace an existing certificate
        this.replaceCertificate(file, type, location);
      }
    },
    addNewCertificate(file, type) {
      if (this.fileTypeCorrect === true) {
        this.startLoader();
        this.$store
          .dispatch('certificates/addNewCertificate', { file, type })
          .then((success) => this.successToast(success))
          .catch(({ message }) => this.errorToast(message))
          .finally(() => this.endLoader());
      }
    },
    replaceCertificate(file, type, location) {
      this.startLoader();
      const reader = new FileReader();
      reader.readAsBinaryString(file);
      reader.onloadend = (event) => {
        const certificateString = event.target.result;
        this.$store
          .dispatch('certificates/replaceCertificate', {
            certificateString,
            type,
            location,
          })
          .then((success) => {
            // Show special message for HTTPS Certificate
            if (type === 'HTTPS Certificate') {
              this.successToast(
                this.$t(
                  'pageCertificates.toast.successReplaceHttpsCertificate',
                ),
              );
            } else {
              this.successToast(success);
            }
          })
          .catch(({ message }) => this.errorToast(message))
          .finally(() => this.endLoader());
      };
    },
    deleteCertificate({ type, location }) {
      this.startLoader();
      this.$store
        .dispatch('certificates/deleteCertificate', {
          type,
          location,
        })
        .then((success) => this.successToast(success))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    getDaysUntilExpired(date) {
      if (!date || !this.bmcTime) return Infinity;
      const validUntilMs = date.getTime();
      if (isNaN(validUntilMs)) return Infinity;
      const currentBmcTimeMs = this.bmcTime.getTime();
      const oneDayInMs = 24 * 60 * 60 * 1000;
      return Math.round((validUntilMs - currentBmcTimeMs) / oneDayInMs);
    },
    getIconStatus(date) {
      const daysUntilExpired = this.getDaysUntilExpired(date);
      if (daysUntilExpired < 1) {
        return 'danger';
      } else if (daysUntilExpired < 31) {
        return 'warning';
      }
    },
    getIsFileTypeCorrect(file) {
      const fileTypeExtension = file.name.split('.').pop();
      return fileTypeExtension === 'pem';
    },
  },
};
</script>

<style lang="scss" src="./Certificates.scss"></style>
