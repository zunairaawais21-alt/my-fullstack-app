const employee = {
    template: `
    <div class="my-4">
        <div class="table-card">
            <div class="table-toolbar">
                <div>
                    <h4 class="table-title">Employees</h4>
                    <p class="table-subtitle">Manage employee profiles, departments, and joining dates.</p>
                </div>
                <button type="button"
                        class="btn btn-primary px-4"
                        data-bs-toggle="modal"
                        data-bs-target="#employeeModal"
                        @click="addClick()">
                    <i class="bi bi-person-plus me-2"></i>Add Employee
                </button>
            </div>

            <div class="table-responsive">
                <table class="table app-table">
                    <thead>
                        <tr>
                            <th>Employee ID</th>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>Date of Joining</th>
                            <th class="text-end">Options</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-if="employees.length === 0">
                            <td colspan="5" class="empty-row">No employees found.</td>
                        </tr>
                        <tr v-for="emp in employees" :key="emp.EmployeeId || emp.employee_id">
                            <td>{{ emp.EmployeeId || emp.employee_id }}</td>
                            <td class="fw-semibold">{{ emp.EmployeeName || emp.employee_name }}</td>
                            <td>{{ getDepartmentText(emp) }}</td>
                            <td>{{ emp.DateOfJoining || emp.date_of_joining }}</td>
                            <td class="text-end">
                                <button type="button"
                                        class="action-btn"
                                        title="Edit employee"
                                        data-bs-toggle="modal"
                                        data-bs-target="#employeeModal"
                                        @click="editClick(emp)">
                                    <i class="bi bi-pencil-square"></i>
                                </button>

                                <button type="button"
                                        class="action-btn"
                                        title="Delete employee"
                                        @click="deleteClick(emp.EmployeeId || emp.employee_id)">
                                    <i class="bi bi-trash3"></i>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="modal fade" id="employeeModal" tabindex="-1" aria-labelledby="employeeModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="employeeModalLabel">{{ modalTitle }}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>

                    <div class="modal-body">
                        <div class="row g-4">
                            <div class="col-md-7">
                                <label class="form-label fw-semibold">Employee Name</label>
                                <input type="text" class="form-control mb-3" v-model="EmployeeName" placeholder="Enter employee name">

                                <label class="form-label fw-semibold">Department</label>
                                <select class="form-select mb-3" v-model="Department">
                                    <option value="">Select Department</option>
                                    <option v-for="dep in departments"
                                            :key="dep.departmentId || dep.department_id"
                                            :value="dep.departmentId || dep.department_id">
                                        {{ dep.departmentName || dep.department_name }}
                                    </option>
                                </select>

                                <label class="form-label fw-semibold">Date of Joining</label>
                                <input type="date" class="form-control mb-3" v-model="DateOfJoining">
                            </div>

                            <div class="col-md-5 text-center">
                                <img width="180" height="180"
                                     class="img-thumbnail mb-3"
                                     alt="Employee photo"
                                     :src="PhotoPath + PhotoFileName" />

                                <input class="form-control" type="file" @change="imageUpload">
                            </div>
                        </div>

                        <div class="pt-3">
                            <button type="button"
                                    v-if="EmployeeId == 0"
                                    @click="createClick()"
                                    class="btn btn-primary px-4"
                                    data-bs-dismiss="modal">
                                Create
                            </button>

                            <button type="button"
                                    v-if="EmployeeId != 0"
                                    @click="updateClick()"
                                    class="btn btn-primary px-4"
                                    data-bs-dismiss="modal">
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `,
    data() {
        return {
            departments: [],
            employees: [],
            modalTitle: "",
            EmployeeId: 0,
            EmployeeName: "",
            Department: "",
            DateOfJoining: "",
            PhotoFileName: "unknown.png",
            PhotoPath: variables.PHOTO_URL
        }
    },
    methods: {
        refreshData() {
            axios.get(variables.API_URL + 'employee')
                .then((response) => {
                    this.employees = response.data;
                });

            axios.get(variables.API_URL + 'department')
                .then((response) => {
                    this.departments = response.data;
                });
        },
        getDepartmentText(emp) {
            var departmentValue = emp.Department || emp.department || emp.department_id || emp.departmentId || "";
            var department = this.departments.find(function (dep) {
                var id = dep.departmentId || dep.department_id;
                var name = dep.departmentName || dep.department_name;
                return id == departmentValue || name == departmentValue;
            });

            if (department) {
                return department.departmentName || department.department_name;
            }

            return departmentValue || "Not assigned";
        },
        addClick() {
            this.modalTitle = "Add Employee";
            this.EmployeeId = 0;
            this.EmployeeName = "";
            this.Department = "";
            this.DateOfJoining = "";
            this.PhotoFileName = "unknown.png";
        },
        editClick(emp) {
            this.modalTitle = "Edit Employee";
            this.EmployeeId = emp.EmployeeId || emp.employee_id;
            this.EmployeeName = emp.EmployeeName || emp.employee_name;
            this.Department = emp.department_id || emp.departmentId || emp.Department || emp.department;
            this.DateOfJoining = emp.DateOfJoining || emp.date_of_joining;
            this.PhotoFileName = emp.profile_pic_filename || "unknown.png";
        },
        createClick() {
            axios.post(variables.API_URL + 'employee', {
                employee_name: this.EmployeeName,
                department_id: this.Department,
                date_of_joining: this.DateOfJoining,
                profile_pic_filename: this.PhotoFileName
            })
            .then((response) => {
                alert(response.data.message || "Employee Added!");
                this.refreshData();
            });
        },
        updateClick() {
            axios.put(variables.API_URL + 'employee/' + this.EmployeeId, {
                employee_id: this.EmployeeId,
                employee_name: this.EmployeeName,
                department_id: this.Department,
                date_of_joining: this.DateOfJoining,
                profile_pic_filename: this.PhotoFileName
            })
            .then((response) => {
                alert(response.data.message || "Employee Updated!");
                this.refreshData();
            });
        },
        deleteClick(id) {
            if (!confirm("Are you sure you want to delete this employee?")) {
                return;
            }
            axios.delete(variables.API_URL + 'employee/' + id)
                .then((response) => {
                    alert(response.data.message || "Employee Deleted!");
                    this.refreshData();
                });
        },
        imageUpload(event) {
            let formData = new FormData();
            formData.append("file", event.target.files[0]);

            axios.post(variables.API_URL + 'employee/savefile', formData)
                .then((response) => {
                    this.PhotoFileName = response.data;
                });
        }
    },
    mounted() {
        this.refreshData();
    }
}