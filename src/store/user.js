
const state = {
  teamData: {},
  userData: {},
  teamId: ''
}

const mutations = {
    // 团队数据
	setTeamData(state,data){
		state.teamData = data;
		state.teamId = data.team_id
	},
	// 用户数据
	setUserData(state,data){
		state.userData = data;
	},
}

const actions = {
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
