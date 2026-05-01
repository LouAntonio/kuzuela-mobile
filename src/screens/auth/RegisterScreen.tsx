import React, { useState, useRef } from 'react';
import {
	View,
	Text,
	TouchableOpacity,
	ScrollView,
	SafeAreaView,
	KeyboardAvoidingView,
	Platform,
	Alert,
	Image,
	StyleSheet,
	TextInput,
	Pressable,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import Animated, {
	FadeInDown,
	SlideInRight,
	SlideOutLeft,
} from 'react-native-reanimated';
import { AuthStackParamList } from '../../types/navigation';
import { useThemeColors } from '../../hooks/useThemeColors';
import Input from '../../components/Input';
import Button from '../../components/Button';
import GoogleButton from '../../components/GoogleButton';

type RegisterNavigationProp = NativeStackNavigationProp<
	AuthStackParamList,
	'Register'
>;

export default function RegisterScreen() {
	const navigation = useNavigation<RegisterNavigationProp>();
	const { themeColors } = useThemeColors();

	const [step, setStep] = useState(1);

	const [email, setEmail] = useState('');
	const [otp, setOtp] = useState('');
	const [firstName, setFirstName] = useState('');
	const [lastName, setLastName] = useState('');
	const [phone, setPhone] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');

	const { isDark } = useThemeColors();
	const inputRef = useRef<TextInput>(null);

	const handleNextStep = () => {
		if (step === 1) {
			if (!email.includes('@')) {
				Alert.alert('Erro', 'Por favor, insira um e-mail válido.');
				return;
			}
			setStep(2);
		} else if (step === 2) {
			if (otp.length < 6) {
				Alert.alert(
					'Erro',
					'Por favor, insira o código OTP corretamente.',
				);
				return;
			}
			setStep(3);
		}
	};

	const handleRegister = () => {
		if (password !== confirmPassword) {
			Alert.alert('Erro', 'As senhas não coincidem.');
			return;
		}
		if (!firstName || !lastName || !password) {
			Alert.alert(
				'Erro',
				'Por favor, preencha os campos obrigatórios (Nome, Sobrenome e Senha).',
			);
			return;
		}
		Alert.alert('Sucesso', 'Conta criada com sucesso!');
		// handle auth logic soon
		navigation.navigate('Login');
	};

	const handleBack = () => {
		if (step > 1) {
			setStep(step - 1);
		} else {
			navigation.goBack();
		}
	};

	const renderHeader = () => {
		let title = 'CADASTRO';
		let subtitle =
			'Crie uma conta e não perca nenhum detalhe das suas conversas e reuniões.';
		if (step === 2) {
			title = 'VERIFICAR EMAIL';
			subtitle = `Enviámos um código OTP para ${email}`;
		} else if (step === 3) {
			title = 'DADOS PESSOAIS';
			subtitle = 'Quase lá! Insira as suas informações finais.';
		}

		return (
			<Animated.View
				key={`header-step-${step}`}
				entering={FadeInDown.duration(600).delay(100)}
				className="items-center mb-8"
			>
				<Image
					source={require('../../../assets/images/logo.png')}
					style={styles.logo}
					className="mb-4 rounded-3xl"
				/>
				<Text
					className="text-3xl font-black mb-2 text-center tracking-tighter"
					style={{ color: themeColors.text }}
				>
					{title}
				</Text>
				<Text
					className="text-base text-center px-6"
					style={[styles.subtitle, { color: themeColors.secondary }]}
				>
					{subtitle}
				</Text>
			</Animated.View>
		);
	};

	const renderStep1 = () => (
		<Animated.View
			key="step1"
			entering={SlideInRight.duration(400)}
			exiting={SlideOutLeft.duration(400)}
		>
			<Input
				label="Email"
				placeholder="Ex: joao@email.com"
				value={email}
				onChangeText={setEmail}
				keyboardType="email-address"
				autoCapitalize="none"
				leftIcon="mail-outline"
			/>
			<Button
				title="Continuar"
				onPress={handleNextStep}
				className="mt-4 mb-6"
			/>

			<View className="flex-row items-center mb-8 mt-4">
				<View
					className="flex-1 h-[1px]"
					style={[
						styles.dividerLine,
						{ backgroundColor: themeColors.border },
					]}
				/>
				<Text
					className="mx-6 text-xs font-bold tracking-widest"
					style={[
						styles.dividerText,
						{ color: themeColors.secondary },
					]}
				>
					OU USE
				</Text>
				<View
					className="flex-1 h-[1px]"
					style={[
						styles.dividerLine,
						{ backgroundColor: themeColors.border },
					]}
				/>
			</View>

			<GoogleButton onPress={() => {}} />
		</Animated.View>
	);

	const renderOtpBoxes = () => {
		const boxes = [];
		for (let i = 0; i < 6; i++) {
			const char = otp[i] || '';
			const isFocused = otp.length === i;
			const dynamicStyle = {
				borderColor: isFocused
					? themeColors.primary
					: themeColors.border,
				backgroundColor: isDark ? '#1F1F1F' : themeColors.background,
				shadowColor: isFocused ? themeColors.primary : 'transparent',
			};
			boxes.push(
				<View
					key={i}
					style={[
						styles.otpBox,
						dynamicStyle,
						isFocused && styles.otpBoxFocused,
					]}
				>
					<Text style={[styles.otpText, { color: themeColors.text }]}>
						{char}
					</Text>
				</View>,
			);
		}
		return <View style={styles.otpContainer}>{boxes}</View>;
	};

	const renderStep2 = () => (
		<Animated.View
			key="step2"
			entering={SlideInRight.duration(400)}
			exiting={SlideOutLeft.duration(400)}
		>
			<Pressable onPress={() => inputRef.current?.focus()}>
				{renderOtpBoxes()}
			</Pressable>

			<TextInput
				ref={inputRef}
				value={otp}
				onChangeText={setOtp}
				keyboardType="number-pad"
				maxLength={6}
				style={styles.hiddenInput}
				autoFocus
			/>

			<Button
				title="Verificar"
				onPress={handleNextStep}
				className="mt-6 mb-8"
			/>
		</Animated.View>
	);

	const renderStep3 = () => (
		<Animated.View
			key="step3"
			entering={SlideInRight.duration(400)}
			exiting={SlideOutLeft.duration(400)}
		>
			<View className="flex-row gap-x-4">
				<View className="flex-1">
					<Input
						label="Nome"
						placeholder="Ex: João"
						value={firstName}
						onChangeText={setFirstName}
						leftIcon="person-outline"
					/>
				</View>
				<View className="flex-1">
					<Input
						label="Sobrenome"
						placeholder="Ex: Silva"
						value={lastName}
						onChangeText={setLastName}
						leftIcon="person-outline"
					/>
				</View>
			</View>

			<Input
				label="Telefone (Opcional)"
				placeholder="9XX XXX XXX"
				value={phone}
				onChangeText={setPhone}
				keyboardType="phone-pad"
				leftIcon="call-outline"
			/>

			<Input
				label="Senha"
				placeholder="Crie sua senha"
				value={password}
				onChangeText={setPassword}
				isPassword
				leftIcon="lock-closed-outline"
			/>

			<Input
				label="Confirmar Senha"
				placeholder="Confirme sua senha"
				value={confirmPassword}
				onChangeText={setConfirmPassword}
				isPassword
				leftIcon="lock-closed-outline"
			/>

			<Button
				title="Criar minha conta"
				onPress={handleRegister}
				className="mt-4 mb-8"
			/>
		</Animated.View>
	);

	return (
		<SafeAreaView
			style={[
				styles.safeArea,
				{ backgroundColor: themeColors.background },
			]}
		>
			<KeyboardAvoidingView
				behavior={Platform.OS === 'ios' ? 'padding' : undefined}
				style={styles.keyboardView}
			>
				<ScrollView
					contentContainerStyle={styles.scrollContent}
					keyboardShouldPersistTaps="handled"
					showsVerticalScrollIndicator={false}
				>
					{step > 1 && (
						<TouchableOpacity
							onPress={handleBack}
							style={styles.backButton}
						>
							<Text
								style={[
									styles.backButtonText,
									{ color: themeColors.primary },
								]}
							>
								← Voltar
							</Text>
						</TouchableOpacity>
					)}

					{renderHeader()}

					{step === 1 && renderStep1()}
					{step === 2 && renderStep2()}
					{step === 3 && renderStep3()}

					<View className="flex-row items-center justify-center mt-8 mb-6">
						<Text
							style={[
								styles.footerText,
								{ color: themeColors.secondary },
							]}
						>
							Já tem conta?{' '}
						</Text>
						<TouchableOpacity
							onPress={() => navigation.navigate('Login')}
						>
							<Text
								style={[
									styles.footerLink,
									{ color: themeColors.primary },
								]}
							>
								ENTRAR AGORA
							</Text>
						</TouchableOpacity>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
	},
	keyboardView: {
		flex: 1,
	},
	scrollContent: {
		flexGrow: 1,
		padding: 24,
		justifyContent: 'center',
	},
	logo: {
		width: 80,
		height: 80,
		resizeMode: 'contain',
	},
	subtitle: {
		opacity: 0.8,
	},
	dividerLine: {
		opacity: 0.3,
	},
	dividerText: {
		opacity: 0.5,
	},
	footerText: {
		fontWeight: '500',
	},
	otpContainer: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		paddingHorizontal: 12,
		marginTop: 16,
	},
	otpBox: {
		width: 48,
		height: 60,
		borderWidth: 1.5,
		borderRadius: 14,
		justifyContent: 'center',
		alignItems: 'center',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 3,
	},
	otpBoxFocused: {
		borderWidth: 2,
	},
	otpText: {
		fontSize: 24,
		fontWeight: '700',
	},
	hiddenInput: {
		position: 'absolute',
		width: 1,
		height: 1,
		opacity: 0,
	},
	footerLink: {
		fontWeight: '900',
	},
	backButton: {
		position: 'absolute',
		top: 10,
		left: 24,
		zIndex: 10,
		padding: 8,
	},
	backButtonText: {
		fontWeight: 'bold',
	},
});
