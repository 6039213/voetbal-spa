export interface WorldCup {
  id: string;
  country: string;
  winner: string;
  runners_up: string;
  third: string;
  fourth: string;
  goalsscored: string;
  qualifiedteams: string;
  matchesplayed: string;
  attendance: string;
}

export interface Match {
  id: string;
  year: string;
  stage: string;
  stadium: string;
  city: string;
  home_team_name: string;
  home_team_goals: string;
  away_team_goals: string;
  away_team_name: string;
  win_conditions: string;
  attendance: string;
  half_time_home_goals: string;
  half_time_away_goals: string;
  referee: string;
  assistant1: string;
  assistant2: string;
  roundid: string;
  matchid: string;
  home_team_initials: string;
  away_team_initials: string;
}

export interface Player {
  id: string;
  roundid: string;
  matchid: string;
  team_initials: string;
  coach_name: string;
  lineup: string;
  shirtnumber: string;
  playername: string;
  position: string | null;
  event: string | null;
}

export interface Year {
  year: string;
}

export interface Country {
  home_team_name: string;
}
