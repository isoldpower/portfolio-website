const REFERRAL_PARAM = "r";
const REFERRAL_CODE_PATTERN = /^[a-z0-9]{6,16}$/;
const REFERRAL_PROPERTIES = ["ref", "ref_company", "ref_position"] as const;

export { REFERRAL_CODE_PATTERN, REFERRAL_PARAM, REFERRAL_PROPERTIES };
