import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const rents = [
  {
    id: "APT-204",
    tenant: "Jordan Miles",
    address: "204 Cedar Ave",
    dueDate: "Sep 12",
    amount: "$1,450",
    status: "Due soon",
  },
  {
    id: "APT-118",
    tenant: "Avery Patel",
    address: "118 Birch St",
    dueDate: "Sep 5",
    amount: "$1,250",
    status: "Overdue",
  },
  {
    id: "APT-502",
    tenant: "Samira Khan",
    address: "502 Willow Dr",
    dueDate: "Oct 1",
    amount: "$1,980",
    status: "Scheduled",
  },
  {
    id: "APT-077",
    tenant: "Miguel Santos",
    address: "77 Maple Ln",
    dueDate: "Sep 28",
    amount: "$1,320",
    status: "Paid",
  },
];

const summary = [
  {
    label: "Collected this month",
    value: "$18,240",
  },
  {
    label: "Outstanding",
    value: "$3,980",
  },
  {
    label: "Active leases",
    value: "24",
  },
];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Rent dashboard</Text>
          <Text style={styles.title}>Manage apartment rents</Text>
          <Text style={styles.subtitle}>
            Track payments, due dates, and tenant status from one place.
          </Text>
        </View>

        <View style={styles.summaryGrid}>
          {summary.map((item) => (
            <View key={item.label} style={styles.summaryCard}>
              <Text style={styles.summaryValue}>{item.value}</Text>
              <Text style={styles.summaryLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming rent activity</Text>
          <Text style={styles.sectionSubtitle}>
            Review your next payments and follow up with tenants.
          </Text>
        </View>

        <View style={styles.list}>
          {rents.map((rent) => (
            <View key={rent.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardTitle}>{rent.tenant}</Text>
                  <Text style={styles.cardSubtitle}>{rent.address}</Text>
                </View>
                <View style={styles.statusPill}>
                  <Text style={styles.statusText}>{rent.status}</Text>
                </View>
              </View>
              <View style={styles.cardRow}>
                <View>
                  <Text style={styles.metaLabel}>Apartment</Text>
                  <Text style={styles.metaValue}>{rent.id}</Text>
                </View>
                <View>
                  <Text style={styles.metaLabel}>Due date</Text>
                  <Text style={styles.metaValue}>{rent.dueDate}</Text>
                </View>
                <View>
                  <Text style={styles.metaLabel}>Amount</Text>
                  <Text style={styles.metaValue}>{rent.amount}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FB",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  kicker: {
    textTransform: "uppercase",
    letterSpacing: 1.4,
    fontSize: 12,
    color: "#7B849E",
    fontWeight: "600",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2A44",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#53627E",
    lineHeight: 22,
  },
  summaryGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    width: "48%",
    shadowColor: "#1F2A44",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2A44",
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 13,
    color: "#7B849E",
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2A44",
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#53627E",
    marginTop: 4,
  },
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#1F2A44",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2A44",
  },
  cardSubtitle: {
    fontSize: 13,
    color: "#7B849E",
    marginTop: 4,
  },
  statusPill: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statusText: {
    color: "#3E5AD6",
    fontSize: 12,
    fontWeight: "600",
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaLabel: {
    fontSize: 12,
    color: "#7B849E",
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2A44",
  },
});
