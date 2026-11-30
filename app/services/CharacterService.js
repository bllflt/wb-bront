import api from "./api";

const getAll = (storyId = 1) => {
  return api.get(`stories/${storyId}/characters?sort=name`);
};

const getAllIDs = (storyId = 1) => {
  return api.get(`stories/${storyId}/characters?fields=id,name&sort=name`);
}

const get = id => {
  return api.get(`characters/${id}`);
};

const create = (data, storyId = 1) => {
  return api.post(`stories/${storyId}/characters`, data);
};

const update = (id, data) => {
  return api.put(`characters/${id}`, data);
};

const remove = id => {
  return api.delete(`characters/${id}`);
};


const findByName = name => {
  return api.get(`characters?name=${name}`);
};

const getCharacterConnections = (id, degree) => {
  return api.get(`characters/${id}/connections?degree=${degree}`);
};

const getCharacterCharacteristics = (id) => {
  return api.get(`characters/${id}/characteristics`);
};

const updateCharacterCharacteristics = (id, characteristics) => {
  return api.patch(`characters/${id}/characteristics`, characteristics);
};

const getCharacterVirtues = (id) => {
  return api.get(`characters/${id}/virtues`);
};

const addCharacterVirtue = (id, virtueName, details = {}) => {
  return api.post(`characters/${id}/virtues/`, { name: virtueName, ...details });
};

const deleteCharacterVirtue = (id, virtueName) => {
  return api.delete(`characters/${id}/virtues/${encodeURIComponent(virtueName)}`);
};

const getCharacterFlaws = (id) => {
  return api.get(`characters/${id}/flaws`);
};

const addCharacterFlaw = (id, flawName, details = {}) => {
  return api.post(`characters/${id}/flaws/`, { name: flawName, ...details });
};

const deleteCharacterFlaw = (id, flawName) => {
  return api.delete(`characters/${id}/flaws/${encodeURIComponent(flawName)}`);
};

const getCharacterAbilities = (id) => {
  return api.get(`characters/${id}/abilities`);
};

const addCharacterAbility = (id, abilityName, details = {}) => {
  return api.post(`characters/${id}/abilities/`, { name: abilityName, ...details });
};

const deleteCharacterAbility = (id, abilityName) => {
  return api.delete(`characters/${id}/abilities/${encodeURIComponent(abilityName)}`);
};

const CharacterService = {
  getAll,
  getAllIDs,
  get,
  create,
  update,
  remove,
  findByName,
  getCharacterConnections,
  getCharacterCharacteristics,
  updateCharacterCharacteristics,
  getCharacterVirtues,
  addCharacterVirtue,
  deleteCharacterVirtue,
  getCharacterFlaws,
  addCharacterFlaw,
  deleteCharacterFlaw,
  getCharacterAbilities,
  addCharacterAbility,
  deleteCharacterAbility
};

export default CharacterService;
