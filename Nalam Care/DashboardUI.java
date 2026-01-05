import javax.swing.*;

public class DashboardUI extends JFrame {
    public DashboardUI() {
        setTitle("Mehra HRIS - Dashboard");
        setSize(1000, 600);
        setLayout(null);
        setLocationRelativeTo(null);
        getContentPane().setBackground(java.awt.Color.decode("#FFF3E0"));

        JLabel title = new JLabel("Dashboard");
        title.setBounds(450, 50, 200, 40);
        add(title);

        JButton payrollBtn = new JButton("Payroll Management");
        payrollBtn.setBounds(400, 150, 200, 50);
        add(payrollBtn);

        JButton logoutBtn = new JButton("Logout");
        logoutBtn.setBounds(400, 250, 200, 50);
        add(logoutBtn);

        payrollBtn.addActionListener(e -> new PayrollUI().setVisible(true));
        logoutBtn.addActionListener(e -> {
            new LoginUI().setVisible(true);
            dispose();
        });
    }
}
