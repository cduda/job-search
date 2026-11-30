export interface SaveSearchResponse {
  feed: Feed;
}

export interface Feed {
  generatedAt: number;
  feedId: string;
  searches: Search[];
  agentChats: any[];
  incomplete: boolean;
  totalNewCount: number;
  view: View;
  results: Results;
  error: null;
  timings: Timings;
}

export interface Results {
  hits: Hit[];
  annotations: { [key: string]: Annotation };
  totalCount: number;
  companyCount: number;
  totalIsLowerBound: boolean;
  newCount: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
  totalPages: number;
  unpackJobCards: boolean;
  allCount: number;
}

export interface Annotation {
  newIn: string[];
  isNew: boolean;
}

export interface Hit {
  id: string;
  job_incarnation: number;
  board_token: string;
  source: string;
  apply_url: string;
  source_and_board_token: string;
  job_information: JobInformation;
  v5_processed_job_data: V5ProcessedJobData;
  enriched_company_data: EnrichedCompanyData;
  _geoloc: Geoloc[];
  original_source_id?: string;
  requisition_id: string;
  collapse_key: string;
  is_expired: boolean;
  attributed_org: AttributedOrg;
  attributed_org_card: AttributedOrgCard | null;
  strict_dedup_cluster_id?: string;
  liberal_dedup_cluster?: string;
  objectID: string;
  dedup_alternates?: DedupAlternate[];
  dedup_other_locations?: string[];
  company_signals?: CompanySignals;
}

export interface Geoloc {
  lat: number;
  lon: number;
}

export interface AttributedOrg {
  org_entity_id: null | string;
  external_id: null | string;
  name: string;
  website: null | string;
  method: Method;
}

export enum Method {
  EightfoldCareerhubSourceEmployer = "eightfold_careerhub_source_employer",
  LlmPick = "llm_pick",
  SingleDeterministic = "single_deterministic",
}

export interface AttributedOrgCard {
  card_source: CardSource;
  industries: string[];
  activities: string[];
  organization_type: OrganizationType;
  nb_employees: number | null;
  year_founded: number;
  latest_fundraising: LatestFundraising | null;
  stock_info: StockInfo | null;
  hq_country: HqCountry;
  tagline: string;
  aliases: string[];
  activities_search_text: string[];
  parent_company: null | string;
  subsidiaries: string[] | null;
}

export enum CardSource {
  AttributedOrg = "attributed_org",
}

export enum HqCountry {
  SE = "SE",
  Us = "US",
}

export interface LatestFundraising {
  funding_type: string;
  lead_investors?: string[];
  total_amount_raised?: number | null;
  year_raised: number;
}

export enum OrganizationType {
  NonProfit = "Non-Profit",
  Private = "Private",
  Public = "Public",
}

export interface StockInfo {
  stock_exchange: StockExchange;
  stock_symbol: string;
}

export enum StockExchange {
  Nasdaq = "NASDAQ",
  NasdaqStockholm = "Nasdaq Stockholm",
  Nyse = "NYSE",
  StockExchangeNasdaq = "Nasdaq",
}

export interface CompanySignals {
  thresholds_version: number;
  high_interview: boolean;
  updated_at: Date;
  low_reject: boolean;
  low_ghost: boolean;
  high_offer: boolean;
}

export interface DedupAlternate {
  id: string;
  requisition_id: string;
  source: string;
  board_token: string;
  apply_url: string;
  location: string;
  rank: number;
}

export interface EnrichedCompanyData {
  enriched_at: Date;
  status: Status;
  name: null | string;
  homepage_uri: null | string;
  hq_country: HqCountry | null;
  parent_company: null | string;
  subsidiaries: string[] | null;
  industries: string[] | null;
  activities: string[] | null;
  nb_employees: number | null;
  year_founded: number | null;
  tagline: null | string;
  organization_type: OrganizationType | null;
  latest_funding_investors: string[] | null;
  latest_funding_type: null | string;
  latest_funding_year: number | null;
  latest_funding_amount: number | null;
  stock_exchange: StockExchange | null;
  stock_symbol: null | string;
  org_entity_id: null | string;
  external_id: null | string;
  board_classification: Classification;
  org_classification: Classification;
}

export enum Classification {
  DirectEmployer = "direct_employer",
}

export enum Status {
  ValidCompany = "VALID_COMPANY",
}

export interface JobInformation {
  title: string;
  job_title_raw: string;
  viewedByUsers: string[];
  num_views: number;
  appliedFromUsers: string[];
  num_applies: number;
  hiddenFromUsers: string[];
  savedFromUsers?: string[];
  num_saves?: number;
  num_interviews?: number;
}

export interface V5ProcessedJobData {
  core_job_title: string;
  requirements_summary: string;
  technical_tools: string[];
  licenses_or_certifications: string[];
  associates_degree_requirement: DegreeRequirement;
  associates_degree_fields_of_study: string[];
  bachelors_degree_requirement: DegreeRequirement;
  bachelors_degree_fields_of_study: string[];
  masters_degree_requirement: DegreeRequirement;
  masters_degree_fields_of_study: string[];
  doctorate_degree_requirement: DegreeRequirement;
  doctorate_degree_fields_of_study: string[];
  licenses_or_certifications_not_mentioned: boolean;
  min_industry_and_role_yoe: number | null;
  "401k_matching": boolean;
  is_min_industry_and_role_yoe_not_mentioned: boolean | null;
  min_management_and_leadership_yoe: number | null;
  is_min_management_and_leadership_yoe_not_mentioned: boolean;
  job_category: JobCategory;
  role_activities: string[];
  commitment: Commitment[];
  role_type: RoleType;
  seniority_level: SeniorityLevel;
  workplace_countries: WorkplaceCountry[];
  boundless_workplace_states: string[];
  boundless_workplace_countries: WorkplaceCountry[];
  boundless_workplace_continents: WorkplaceContinent[];
  workplace_continents: WorkplaceContinent[];
  workplace_states: string[];
  workplace_cities: string[];
  workplace_counties: string[];
  workplace_type: WorkplaceType;
  workplace_physical_environment: WorkplacePhysicalEnvironment;
  oral_communication_level: CognitiveDemand;
  physical_labor_intensity: PhysicalLaborIntensity;
  physical_position: PhysicalPosition;
  computer_usage: CognitiveDemand;
  cognitive_demand: CognitiveDemand;
  air_travel_requirement: TravelRequirement;
  land_travel_requirement: TravelRequirement;
  morning_shift_work: TWork;
  evening_shift_work: TWork;
  overnight_work: TWork;
  formatted_workplace_location: string;
  on_call_requirement: OnCallRequirement;
  weekend_availability_required: boolean;
  holiday_availability_required: boolean;
  generous_paid_time_off: boolean;
  four_day_work_week: boolean;
  overtime_required: boolean;
  is_workplace_worldwide_ok: boolean;
  language_requirements: LanguageRequirement[];
  num_language_requirements: number;
  number_of_workplace_cities: number;
  number_of_workplace_counties: number;
  number_of_workplace_states: number;
  number_of_workplace_countries: number;
  number_of_workplace_continents: number;
  yearly_max_compensation: number | null;
  yearly_min_compensation: number | null;
  monthly_max_compensation: number | null;
  monthly_min_compensation: number | null;
  weekly_max_compensation: number | null;
  weekly_min_compensation: number | null;
  hourly_max_compensation: number | null;
  hourly_min_compensation: number | null;
  "bi-weekly_min_compensation": number | null;
  "bi-weekly_max_compensation": number | null;
  daily_min_compensation: number | null;
  daily_max_compensation: number | null;
  estimated_publish_date: Date;
  estimated_publish_date_millis: number;
  fair_chance: boolean;
  visa_sponsorship: boolean;
  relocation_assistance: boolean;
  military_veterans: boolean;
  tuition_reimbursement: boolean;
  retirement_plan: boolean;
  generous_parental_leave: boolean;
  is_high_school_required: boolean;
  is_driver_license_required: boolean;
  is_compensation_transparent: boolean;
  listed_compensation_currency: ListedCompensationCurrency;
  listed_compensation_frequency: ListedCompensationFrequency;
  security_clearance: SecurityClearance;
  position_employer_type: PositionEmployerType;
  company_name: string;
  company_website: null | string;
  company_sector_and_industry: null | string;
  company_activities: string[] | null;
  company_tagline: null | string;
}

export enum TravelRequirement {
  Minimal = "Minimal",
  None = "None",
}

export enum DegreeRequirement {
  NotMentioned = "Not Mentioned",
  Preferred = "Preferred",
  Required = "Required",
}

export enum WorkplaceContinent {
  Europe = "Europe",
  NorthAmerica = "North America",
}

export enum WorkplaceCountry {
  CA = "CA",
  Us = "US",
}

export enum CognitiveDemand {
  High = "High",
  Medium = "Medium",
}

export enum Commitment {
  FullTime = "Full Time",
}

export enum TWork {
  NotIndicated = "Not Indicated",
  Required = "Required",
}

export enum JobCategory {
  SoftwareDevelopment = "Software Development",
}

export enum LanguageRequirement {
  English = "English",
}

export enum ListedCompensationCurrency {
  Usd = "USD",
}

export enum ListedCompensationFrequency {
  Yearly = "Yearly",
}

export enum OnCallRequirement {
  None = "None",
  OccasionalOnceAMonthOrLess = "Occasional (once a month or less)",
  RegularOnceAWeekOrMore = "Regular (once a week or more)",
}

export enum PhysicalLaborIntensity {
  Low = "Low",
}

export enum PhysicalPosition {
  Sitting = "Sitting",
}

export enum PositionEmployerType {
  ExternalPosition = "External Position",
  InternalPosition = "Internal Position",
}

export enum RoleType {
  IndividualContributor = "Individual Contributor",
  PeopleManager = "People Manager",
}

export enum SecurityClearance {
  None = "None",
  Other = "Other",
  Secret = "Secret",
  TopSecretSCI = "Top Secret/SCI",
}

export enum SeniorityLevel {
  EntryLevel = "Entry Level",
  MidLevel = "Mid Level",
  SeniorLevel = "Senior Level",
}

export enum WorkplacePhysicalEnvironment {
  Office = "Office",
}

export enum WorkplaceType {
  Remote = "Remote",
}

export interface Search {
  id: string;
  name: string;
  state: State;
  newCount: number;
  newSince: number;
  lastCheckedAt: number;
  visited: boolean;
}

export interface State {
  locations: Location[];
  searchQuery?: string;
  commitmentTypes?: Commitment[];
  dateFetchedPastNDays: number;
  sortBy: string;
  jobTitleQuery: string;
  technologyKeywordsQuery: string;
}

export interface Location {
  formatted_address: string;
  types: string[];
  geometry: Geometry;
  id: string;
  address_components: AddressComponent[];
  options: Options;
  workplace_types: WorkplaceType[];
}

export interface AddressComponent {
  long_name: string;
  short_name: HqCountry;
  types: string[];
}

export interface Geometry {
  location: Geoloc;
}

export interface Options {
  flexible_regions: string[];
}

export interface Timings {
  esLatencyMs: number;
  agentLatencyMs: null;
  rounds: Array<Array<number | string>>;
  slowest: Slowest[];
}

export interface Slowest {
  round: string;
  kind: string;
  took: number;
  requests: number;
}

export interface View {
  unreadOnly: boolean;
  q: string;
  sort: string;
  refinementKeys: any[];
  filtersEdited: boolean;
  keywordEdited: boolean;
  searchKey: null;
}

export interface HiringCafeFormattedOutput {
  exportedAt: Date;
  source: string;
  jobs: Job[];
}

export interface Job {
  id: string;
  job_incarnation: number;
  company?: string;
  title?: string;
  location?: string;
  workplaceType?: string;
  workplaceStates: string[];
  employmentType?: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
  postedAt?: Date;
  url?: string;
  requirements: string[];
  requirementsSummary?: string;
  technologies_used: string[];
}
