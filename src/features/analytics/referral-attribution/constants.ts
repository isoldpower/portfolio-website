const REFERRAL_PARAM = "r";
const REFERRAL_CODE_PATTERN = /^[a-z0-9]{6,16}$/;
const REFERRAL_PROPERTIES = ["ref", "ref_company", "ref_position"] as const;
const REFERRAL_LANDED_EVENT = "referral_landed";

const REFERRAL_QUERY = `*[_type == "referral" && code == $code][0]{
    company,
    "position": coalesce(position, null)
}`;

export { REFERRAL_CODE_PATTERN, REFERRAL_LANDED_EVENT, REFERRAL_PARAM, REFERRAL_PROPERTIES, REFERRAL_QUERY };
