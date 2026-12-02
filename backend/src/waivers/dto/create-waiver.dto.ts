import { IsBoolean, IsEmail, IsIn, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

const FOOT_SIZES = [
  '렌탈 없음',
  '220',
  '225',
  '230',
  '235',
  '240',
  '245',
  '250',
  '255',
  '260',
  '265',
  '270',
  '275',
  '280',
  '285',
  '290',
  '295',
  '300',
];

const TOP_SIZES = ['렌탈 없음', '85', '90', '95', '100', '105', '110', '115'];

const COURSES = [
  'Level 1',
  'Level 2',
  'Level 3',
  'Level 4',
  'AIDA 강사과정',
  '체험다이빙',
  '펀다이빙',
  '노핀 코스',
  '인도어·수심 트레이닝',
  '온라인 코칭',
  '제주한달살기',
  '정기 회원권',
  '키즈 프리다이빙',
  '장애인 맞춤형 수중활동 교육',
];

export class CreateWaiverDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  phone: string;

  @IsEmail()
  @MaxLength(120)
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  emergencyContact: string;

  @IsString()
  @IsIn(COURSES)
  course: string;

  @IsString()
  @IsIn(FOOT_SIZES)
  footSize: string;

  @IsString()
  @IsIn(TOP_SIZES)
  topSize: string;

  @IsBoolean()
  agreed: boolean;

  @IsString()
  @MinLength(100)
  signatureDataUrl: string;
}
