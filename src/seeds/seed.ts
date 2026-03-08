import "reflect-metadata";
import { AppDataSource } from "../data-source";
import { Provider, ProviderType, ProviderStatus } from "../entities/Provider";
import { Credential, CredentialType, CredentialStatus } from "../entities/Credential";
import { Availability } from "../entities/Availability";
import { Patient } from "../entities/Patient";
import { Appointment, AppointmentStatus } from "../entities/Appointment";

const TENANT_A = "11111111-1111-1111-1111-111111111111";
const TENANT_B = "22222222-2222-2222-2222-222222222222";

const specialities = [
  "Cardiology", "Neurology", "Pediatrics", "Orthopedics", "Dermatology",
  "Oncology", "Radiology", "Psychiatry", "Gastroenterology", "Endocrinology",
  "Pulmonology", "Nephrology", "Rheumatology", "Urology", "Ophthalmology",
];

const providerFirstNames = [
  "James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael",
  "Linda", "William", "Barbara", "David", "Susan", "Richard", "Jessica",
  "Joseph", "Sarah", "Thomas", "Karen", "Charles", "Lisa",
];

const providerLastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller",
  "Davis", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson",
  "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez",
];

const patientFirstNames = [
  "Alice", "Bob", "Carol", "Dan", "Eva", "Frank", "Grace", "Henry",
  "Iris", "Jack", "Kate", "Leo", "Mia", "Noah", "Olivia", "Paul",
  "Quinn", "Rose", "Sam", "Tina", "Uma", "Victor", "Wendy", "Xander",
  "Yara", "Zoe", "Aaron", "Bella", "Chris", "Diana",
];

const patientLastNames = [
  "Adams", "Baker", "Carter", "Diaz", "Evans", "Foster", "Green",
  "Hall", "Ingram", "James", "King", "Lewis", "Morgan", "Nash",
  "Owen", "Price", "Quinn", "Reed", "Stone", "Turner", "Underwood",
  "Vance", "Wade", "Xu", "Young", "Zimmerman", "Abbott", "Bell",
  "Cole", "Dean",
];

const providerTypes = [ProviderType.DOCTOR, ProviderType.DOCTOR, ProviderType.NURSE, ProviderType.CLINIC];
const credentialTypes = [
  CredentialType.LICENSE,
  CredentialType.BOARD_CERTIFICATION,
  CredentialType.MEDICAL_DEGREE,
  CredentialType.DEA_REGISTRATION,
];
function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

async function seed() {
  await AppDataSource.initialize();

  const providerRepo     = AppDataSource.getRepository(Provider);
  const credentialRepo   = AppDataSource.getRepository(Credential);
  const availabilityRepo = AppDataSource.getRepository(Availability);
  const patientRepo      = AppDataSource.getRepository(Patient);
  const appointmentRepo  = AppDataSource.getRepository(Appointment);

  console.log("Seeding providers...");
  const providerRows: Partial<Provider>[] = [];
  for (let i = 0; i < 60; i++) {
    const tenantId = i < 40 ? TENANT_A : TENANT_B;
    const firstName = pick(providerFirstNames, i);
    const lastName  = pick(providerLastNames, i);
    const type      = pick(providerTypes, i);
    const prefix    = type === ProviderType.DOCTOR ? "Dr." : type === ProviderType.NURSE ? "RN" : "";
    const name      = prefix ? `${prefix} ${firstName} ${lastName}` : `${firstName} ${lastName} Clinic`;
    providerRows.push({
      tenantId,
      name,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@hpms.com`,
      phone: `+1-555-${String(i).padStart(4, "0")}`,
      type,
      speciality: pick(specialities, i),
      licenseNumber: type !== ProviderType.CLINIC ? `LIC-${10000 + i}` : undefined,
      status: i % 10 === 0 ? ProviderStatus.INACTIVE : ProviderStatus.ACTIVE,
    });
  }
  const providers = await providerRepo.save(providerRepo.create(providerRows as Provider[]));

  console.log("Seeding credentials...");
  const credentialRows: Partial<Credential>[] = [];
  for (let i = 0; i < providers.length; i++) {
    const p = providers[i];
    if (p.type === ProviderType.CLINIC) continue;
    // 1–3 credentials per provider
    const count = (i % 3) + 1;
    for (let c = 0; c < count; c++) {
      credentialRows.push({
        tenantId: p.tenantId,
        providerId: p.id,
        credentialType: pick(credentialTypes, i + c),
        issuingAuthority: `State Board ${i % 5 + 1}`,
        licenseNumber: `CRED-${20000 + i * 3 + c}`,
        issueDate: "2018-01-01",
        expiryDate: c === 0 && i % 8 === 0 ? "2024-01-01" : "2027-01-01",
        status: c === 0 && i % 8 === 0 ? CredentialStatus.EXPIRED : CredentialStatus.ACTIVE,
      });
    }
  }
  await credentialRepo.save(credentialRepo.create(credentialRows as Credential[]));

  console.log("Seeding availability...");
  const availabilityRows: Partial<Availability>[] = [];
  for (let i = 0; i < providers.length; i++) {
    const p = providers[i];
    // Mon–Fri (1–5) for most, Mon/Wed/Fri for some
    const days = i % 3 === 0 ? [1, 3, 5] : [1, 2, 3, 4, 5];
    for (const day of days) {
      availabilityRows.push({
        tenantId: p.tenantId,
        providerId: p.id,
        dayOfWeek: day,
        startTime: i % 4 === 0 ? "13:00:00" : "09:00:00",
        endTime: i % 4 === 0 ? "20:00:00" : "17:00:00",
        isAvailable: true,
      });
    }
  }
  await availabilityRepo.save(availabilityRepo.create(availabilityRows as Availability[]));

  console.log("Seeding patients...");
  const patientRows: Partial<Patient>[] = [];
  for (let i = 0; i < 60; i++) {
    const tenantId  = i < 40 ? TENANT_A : TENANT_B;
    const firstName = pick(patientFirstNames, i);
    const lastName  = pick(patientLastNames, i);
    const year      = 1950 + (i * 13 % 50);
    const month     = String((i % 12) + 1).padStart(2, "0");
    const day       = String((i % 28) + 1).padStart(2, "0");
    patientRows.push({
      tenantId,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@patient.com`,
      phone: `+1-444-${String(i).padStart(4, "0")}`,
      dateOfBirth: `${year}-${month}-${day}`,
    });
  }
  const patients = await patientRepo.save(patientRepo.create(patientRows as Patient[]));

  console.log("Seeding appointments...");
  const appointmentRows: Partial<Appointment>[] = [];
  // ~4 appointments per provider
  for (let i = 0; i < providers.length * 4; i++) {
    const provider = pick(providers, i);
    // match patient to same tenant
    const tenantPatients = patients.filter((p) => p.tenantId === provider.tenantId);
    const patient = pick(tenantPatients, i);
    const daysOffset = (i % 60) - 30; // -30 to +29 days from now
    const scheduledAt = new Date(Date.now() + daysOffset * 86400000);
    scheduledAt.setHours(9 + (i % 8), (i % 2) * 30, 0, 0);
    appointmentRows.push({
      tenantId: provider.tenantId,
      providerId: provider.id,
      patientId: patient.id,
      scheduledAt,
      durationMinutes: [15, 30, 45, 60][i % 4],
      status: daysOffset < 0 ? pick([AppointmentStatus.COMPLETED, AppointmentStatus.NO_SHOW, AppointmentStatus.CANCELLED], i) : AppointmentStatus.SCHEDULED,
      notes: i % 5 === 0 ? `Follow-up visit ${i}` : undefined,
    });
  }
  await appointmentRepo.save(appointmentRepo.create(appointmentRows as Appointment[]));

  console.log(`
Seeding complete:
  Providers:    ${providerRows.length}  (40 tenant-A, 20 tenant-B)
  Credentials:  ${credentialRows.length}
  Availability: ${availabilityRows.length} slots
  Patients:     ${patientRows.length}   (40 tenant-A, 20 tenant-B)
  Appointments: ${appointmentRows.length}
  `);

  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error("Seeding error:", err);
  process.exit(1);
});
