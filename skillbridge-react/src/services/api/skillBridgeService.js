import {
  companyDashboard,
  companyProfile,
  landingSnapshot,
  matchingData,
  studentDashboard,
  studentProfile
} from "../../data/mockData";
import { mockResponse } from "./client";

export const skillBridgeService = {
  async getLandingSnapshot() {
    return mockResponse(landingSnapshot, { delay: 450 });
  },
  async getStudentDashboard() {
    return mockResponse(studentDashboard, { delay: 700 });
  },
  async getCompanyDashboard() {
    return mockResponse(companyDashboard, { delay: 650 });
  },
  async getMatchingData() {
    return mockResponse(matchingData, { delay: 500 });
  },
  async getStudentProfile() {
    return mockResponse(studentProfile, { delay: 420 });
  },
  async getCompanyProfile() {
    return mockResponse(companyProfile, { delay: 420 });
  }
};
