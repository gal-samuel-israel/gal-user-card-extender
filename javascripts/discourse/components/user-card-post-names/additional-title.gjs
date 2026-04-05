import AdditionalTitleBase from "../additional-title-base";

export default class UserCardPostNamesAdditionalTitle extends AdditionalTitleBase {
  <template>
    {{#if this.additionalTitle}}
      <div>
        <img
          class="community-icon gjs-added"
          src={{this.communityIconUrl}}
        />
        {{this.additionalTitle}}
      </div>
    {{/if}}
  </template>
}
