import AdditionalTitleBase from "../additional-title-base";

export default class UserCardPostNamesAdditionalTitleLegacy extends AdditionalTitleBase {
  <template>
    {{#if this.additionalTitle}}
      <div><img class="community-icon" src={{this.communityIconUrl}} /> {{this.additionalTitle}}</div>
    {{/if}}
  </template>
}
