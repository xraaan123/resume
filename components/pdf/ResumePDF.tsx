import {
  Document,
  Page,
  View,
  Text,
  Link,
  Image,
  Svg,
  Path,
  Polyline,
  Line,
  Font,
  StyleSheet,
} from "@react-pdf/renderer";
import type { Resume } from "@/lib/types";
import { formatDateRange, formatYearRange, prettifyStatus } from "@/lib/format";

const GITHUB_ICON_PATH =
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";

Font.register({
  family: "Source Serif 4",
  fonts: [
    { src: "/fonts/SourceSerif4-Regular.woff", fontWeight: 400 },
    { src: "/fonts/SourceSerif4-SemiBold.woff", fontWeight: 600 },
  ],
});

Font.register({
  family: "Inter",
  fonts: [
    { src: "/fonts/Inter-Regular.woff", fontWeight: 400 },
    { src: "/fonts/Inter-SemiBold.woff", fontWeight: 600 },
    { src: "/fonts/Inter-Bold.woff", fontWeight: 700 },
  ],
});

Font.registerHyphenationCallback((word) => [word]);

const INK = "#1c1b19";
const ACCENT = "#1e3a5f";

const styles = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 9.5,
    color: INK,
    padding: "34pt",
    lineHeight: 1.4,
  },
  headerBlock: {
    paddingBottom: 12,
    marginBottom: 14,
    borderBottom: "0.75pt solid #e3e0d8",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  photo: {
    width: 48,
    borderRadius: 4,
    objectFit: "contain",
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontFamily: "Source Serif 4",
    fontWeight: 600,
    fontSize: 20,
    lineHeight: 1.15,
  },
  headline: {
    marginTop: 3,
    fontSize: 10,
    fontWeight: 600,
    color: ACCENT,
    lineHeight: 1.2,
  },
  summary: {
    marginTop: 8,
    lineHeight: 0.74,
    color: "#3a3835",
  },
  contactRow: {
    marginTop: 6,
    flexDirection: "row",
    flexWrap: "wrap",
    fontSize: 8,
    color: "#57544f",
    gap: 8,
  },
  body: {
    flexDirection: "row",
    gap: 20,
  },
  leftCol: {
    flexBasis: 0,
    flexGrow: 33,
  },
  rightCol: {
    flexBasis: 0,
    flexGrow: 67,
  },
  section: {
    marginTop: 12,
  },
  sectionLabelFirst: {
    marginTop: 0,
  },
  sectionLabel: {
    fontSize: 7,
    fontWeight: 600,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: ACCENT,
    marginBottom: 8,
  },
  item: {
    marginBottom: 8,
  },
  itemHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  itemTitle: {
    fontFamily: "Source Serif 4",
    fontSize: 10.5,
    flex: 1,
    paddingRight: 8,
  },
  itemTitleFull: {
    fontFamily: "Source Serif 4",
    fontSize: 10.5,
  },
  itemMeta: {
    fontSize: 8,
    color: "#78756f",
  },
  bulletRow: {
    flexDirection: "row",
    marginTop: 3,
  },
  bulletDot: {
    width: 10,
    color: "#78756f",
  },
  bulletText: {
    flex: 1,
    color: "#3a3835",
  },
  skillRow: {
    marginBottom: 6,
  },
  skillCategory: {
    fontSize: 8.5,
    fontWeight: 600,
    color: INK,
  },
  skillList: {
    marginTop: 2,
    fontSize: 8.5,
    color: "#57544f",
  },
  link: {
    color: INK,
    textDecoration: "none",
  },
  projectBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
    backgroundColor: "#f0eee8",
    borderRadius: 8,
    paddingTop: 2,
    paddingBottom: 2,
    paddingLeft: 6,
    paddingRight: 6,
  },
  projectBadgeText: {
    fontSize: 7,
    lineHeight: 1,
    color: INK,
  },
  projectLinkRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 3,
  },
  projectLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  projectLinkText: {
    fontSize: 8,
    color: INK,
  },
});

export default function ResumePDF({ data }: { data: Resume }) {
  const { profile, experience, education, skills, projects } = data;

  const skillGroups = new Map<string, string[]>();
  for (const skill of skills) {
    const list = skillGroups.get(skill.category) ?? [];
    list.push(skill.name);
    skillGroups.set(skill.category, list);
  }

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {profile && (
          <View style={styles.headerBlock}>
            <View style={styles.header}>
              {profile.photo_url && (
                <Image src={profile.photo_url} style={styles.photo} />
              )}
              <View style={styles.headerText}>
                <Text style={styles.name}>{profile.name}</Text>
                {profile.headline && (
                  <Text style={styles.headline}>{profile.headline}</Text>
                )}
                {(profile.email || profile.phone || profile.location) && (
                  <View style={styles.contactRow}>
                    {profile.email && <Text>{profile.email}</Text>}
                    {profile.phone && <Text>{profile.phone}</Text>}
                    {profile.location && <Text>{profile.location}</Text>}
                  </View>
                )}
                {profile.socials.length > 0 && (
                  <View style={styles.contactRow}>
                    {profile.socials.map((social) => (
                      <Link
                        key={social.url}
                        src={social.url}
                        style={styles.link}
                      >
                        {social.label}
                      </Link>
                    ))}
                  </View>
                )}
              </View>
            </View>
            {profile.summary && (
              <Text style={styles.summary}>{profile.summary}</Text>
            )}
          </View>
        )}

        <View style={styles.body}>
          <View style={styles.leftCol}>
            {skills.length > 0 && (
              <View style={[styles.section, styles.sectionLabelFirst]}>
                <Text style={styles.sectionLabel}>Skills</Text>
                {Array.from(skillGroups.entries()).map(([category, names]) => (
                  <View key={category} style={styles.skillRow}>
                    <Text style={styles.skillCategory}>{category}</Text>
                    <Text style={styles.skillList}>{names.join(" · ")}</Text>
                  </View>
                ))}
              </View>
            )}

            {education.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Education</Text>
                {education.map((edu) => {
                  const degreeLine = [edu.degree, edu.field]
                    .filter(Boolean)
                    .join(", ");
                  return (
                    <View
                      key={edu.id}
                      style={[styles.item, { marginBottom: 10 }]}
                      wrap={false}
                    >
                      <View style={styles.itemHeaderRow}>
                        <Text style={styles.itemTitle}>{edu.school}</Text>
                        <Text style={[styles.itemMeta, { flexShrink: 0 }]}>
                          {formatYearRange(edu.start_date, edu.end_date)}
                        </Text>
                      </View>
                      {edu.gpa && (
                        <Text
                          style={[
                            styles.itemMeta,
                            { marginTop: 3, color: INK, fontWeight: 600 },
                          ]}
                        >
                          GPA {edu.gpa}
                        </Text>
                      )}
                      {degreeLine && (
                        <Text style={[styles.itemMeta, { marginTop: 2 }]}>
                          {degreeLine}
                        </Text>
                      )}
                    </View>
                  );
                })}
              </View>
            )}

            {projects.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Projects</Text>
                {projects.slice(0, 3).map((project) => (
                  <View
                    key={project.id}
                    style={[styles.item, { marginBottom: 8 }]}
                    wrap={false}
                  >
                    <Text style={styles.skillCategory}>{project.name}</Text>
                    {project.status && (
                      <View style={styles.projectBadge}>
                        <Text style={styles.projectBadgeText}>
                          {prettifyStatus(project.status)}
                        </Text>
                      </View>
                    )}
                    {project.highlight.length > 0 && (
                      <Text style={[styles.itemMeta, { marginTop: 2 }]}>
                        {project.highlight[0]}
                      </Text>
                    )}
                    {(project.url || project.github_url) && (
                      <View style={styles.projectLinkRow}>
                        {project.url && (
                          <Link src={project.url} style={styles.link}>
                            <View style={styles.projectLink}>
                              <Svg width={7} height={7} viewBox="0 0 24 24">
                                <Path
                                  d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                                  fill="none"
                                  stroke={INK}
                                  strokeWidth={2.5}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <Polyline
                                  points="15 3 21 3 21 9"
                                  fill="none"
                                  stroke={INK}
                                  strokeWidth={2.5}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <Line
                                  x1={10}
                                  y1={14}
                                  x2={21}
                                  y2={3}
                                  stroke={INK}
                                  strokeWidth={2.5}
                                  strokeLinecap="round"
                                />
                              </Svg>
                              <Text style={styles.projectLinkText}>Live</Text>
                            </View>
                          </Link>
                        )}
                        {project.github_url && (
                          <Link src={project.github_url} style={styles.link}>
                            <View style={styles.projectLink}>
                              <Svg width={7} height={7} viewBox="0 0 24 24">
                                <Path d={GITHUB_ICON_PATH} fill={INK} />
                              </Svg>
                              <Text style={styles.projectLinkText}>Code</Text>
                            </View>
                          </Link>
                        )}
                      </View>
                    )}
                  </View>
                ))}
              </View>
            )}
          </View>

          <View style={styles.rightCol}>
            {experience.length > 0 && (
              <View style={styles.sectionLabelFirst}>
                <Text style={styles.sectionLabel}>Experience</Text>
                {experience.map((exp) => (
                  <View key={exp.id} style={styles.item} wrap={false}>
                    <Text style={styles.itemTitleFull}>
                      {exp.role} · {exp.company}
                    </Text>
                    <Text style={styles.itemMeta}>
                      {formatDateRange(exp.start_date, exp.end_date)}
                    </Text>
                    {exp.client && (
                      <Text style={styles.itemMeta}>
                        On-site at {exp.client}
                      </Text>
                    )}
                    {exp.location && (
                      <Text style={styles.itemMeta}>{exp.location}</Text>
                    )}
                    {exp.bullets.map((bullet, i) => (
                      <View key={i} style={styles.bulletRow}>
                        <Text style={styles.bulletDot}>•</Text>
                        <Text style={styles.bulletText}>{bullet}</Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
}
