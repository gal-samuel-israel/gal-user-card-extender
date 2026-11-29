import Component from "@glimmer/component";
import { service } from "@ember/service";
import { tracked } from "@glimmer/tracking";
import jQuery from "jquery";

export default class AdditionalTitleBase extends Component {
  @service currentUser;

  @tracked additionalTitle = null;

  destroying = false;
  debug = false;

  constructor(owner, args) {
    super(owner, args);

    this.showOnlyToAdmins = settings?.enable_modal_only_for_admins;
    this.debugForAdmins = settings?.enable_debug_for_admins;
    this.debugFooter =
      this.debugForAdmins && settings?.enable_modal_footer_internal_debug;
    this.debug4All = settings?.enable_debug_for_all;
    this.debugForUsers = settings?.enable_debug_for_user_ids;

    const debugForIDs = this.debugForUsers
      ? this.debugForUsers.split("|")
      : null;

    if (this.currentUser?.admin && this.debugForAdmins) {
      this.debug = true;
    }

    if (
      debugForIDs &&
      this.currentUser?.id &&
      debugForIDs.includes(this.currentUser.id.toString())
    ) {
      this.debug = true;
    }

    if (this.debug4All) {
      this.debug = true;
    }

    if (this.debug) {
      console.log("component init start");
      console.log(args);
    }

    if (!this.shouldRenderComponent) {
      if (this.debug) {
        console.log("destroy");
      }

      this.destroying = true;
      return;
    }

    const tryUser = this.outletArgs?.user ?? null;
    const tryModel = this.outletArgs?.model ?? null;

    let userGroups;
    let userTitle;

    if (tryUser) {
      if (this.debug) {
        console.log("found user");
      }

      userGroups = tryUser.visibleGroups;
      userTitle = tryUser.title;
    } else if (tryModel) {
      if (this.debug) {
        console.log("found model");
      }

      userGroups = tryModel.visibleGroups;
      userTitle = tryModel.title;
    }

    if (this.debug) {
      console.log("userGroups:", userGroups);
    }

    if (!userGroups) {
      this.fetchUserGroups(tryUser?.username || tryModel?.username);
    } else {
      this.handleUserGroups(userGroups, userTitle);
    }
  }

  get outletArgs() {
    return this.args.outletArgs ?? this.args;
  }

  get shouldRenderComponent() {
    return !!this.currentUser && !(!this.currentUser?.admin && this.showOnlyToAdmins);
  }

  get communityIconUrl() {
    return settings?.theme_uploads?.img_ico_algosec_community;
  }

  fetchUserGroups(userName) {
    if (!userName) {
      return;
    }

    if (this.debug) {
      console.log("fetching user groups");
    }

    jQuery.ajax({
      method: "GET",
      url: `/u/${userName}.json`,
      success: (result) => {
        const userGroups = result.user.groups;
        const userTitle = result.user.title;

        this.handleUserGroups(userGroups, userTitle);
      },
    });
  }

  handleUserGroups(userGroups, userTitle) {
    if (this.debug) {
      console.log("handling userGroups:", userGroups);
    }

    let isEmployee = false;

    if (userGroups?.length > 2) {
      isEmployee = userGroups.some((item) => {
        return item.name === "Algosec" || item.name === "staff";
      });
    }

    if (this.debug) {
      console.log("isEmployee: ", isEmployee);
    }

    let calcTitle = userTitle;

    if (isEmployee) {
      calcTitle =
        calcTitle === undefined || calcTitle === "" || calcTitle === null
          ? "AlgoSec Employee"
          : "AlgoSec";
    }

    this.additionalTitle = calcTitle;

    if (this.debug) {
      console.log("userTitle: ", userTitle);
      console.log("isEmployee: ", isEmployee);
      console.log("calcTitle: ", calcTitle);
    }
  }
}
